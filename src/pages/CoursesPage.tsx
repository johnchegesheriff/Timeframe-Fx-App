import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Container } from '../components/ui/Container';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { 
  BookOpen, 
  Play, 
  Clock, 
  Users, 
  Star, 
  CheckCircle, 
  Bookmark, 
  BookmarkCheck,
  Award,
  BarChart3,
  Filter,
  Search,
  Download,
  Calendar
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth } from '../contexts/AuthContext';

interface CourseWithEnrollment {
  id: string;
  title: string;
  description: string;
  instructor: string;
  duration: string;
  lessons_count: number;
  level: 'beginner' | 'intermediate' | 'advanced';
  price: number;
  image_url?: string;
  rating: number;
  students_count: number;
  certificate_available: boolean;
  tags: string[];
  is_published: boolean;
  created_at: string;
  updated_at: string;
  progress: number;
  isBookmarked: boolean;
  isEnrolled: boolean;
  enrollment?: any;
  reviews?: any[];
}

interface UserStats {
  coursesCompleted: number;
  totalHoursLearned: number;
  certificatesEarned: number;
  currentStreak: number;
  averageScore: number;
}

export default function CoursesPage() {
  const { isAuthenticated, user, loading: authLoading } = useAuth();
  
  const [courses, setCourses] = useState<CourseWithEnrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showEnrolledOnly, setShowEnrolledOnly] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<CourseWithEnrollment | null>(null);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    comment: ''
  });

  // Show loading while auth is being determined
  if (authLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return (
      <section className="py-24">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Access Required</h1>
            <p className="text-lg text-gray-600 mb-8">
              Please log in to access our courses and track your learning progress.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
              <Link to="/login">
                <Button variant="primary" className="w-full sm:w-auto">
                  Log In
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="outline" className="w-full sm:w-auto">
                  Create Account
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  const userStats: UserStats = {
    coursesCompleted: 12,
    totalHoursLearned: 156,
    certificatesEarned: 8,
    currentStreak: 15,
    averageScore: 87
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const { data: coursesData, error: coursesError } = await supabase
        .from('courses')
        .select('*')
        .eq('is_published', true);

      if (coursesError) throw coursesError;

      // Fetch user enrollments and bookmarks
      const userId = user?.id;
      if (!userId) return;

      const { data: enrollments } = await supabase
        .from('course_enrollments')
        .select('*')
        .eq('user_id', userId);

      const { data: bookmarks } = await supabase
        .from('bookmarks')
        .select('course_id')
        .eq('user_id', userId);

      // Fetch reviews for each course
      const { data: reviews } = await supabase
        .from('course_reviews')
        .select(`
          *,
          profiles:user_id (
            first_name,
            last_name
          )
        `);
      const coursesWithEnrollment: CourseWithEnrollment[] = coursesData.map(course => {
        const enrollment = enrollments?.find(e => e.course_id === course.id);
        const isBookmarked = bookmarks?.some(b => b.course_id === course.id) || false;
        const courseReviews = reviews?.filter(r => r.course_id === course.id) || [];
        
        return {
          ...course,
          progress: enrollment?.progress || 0,
          isBookmarked,
          isEnrolled: !!enrollment,
          enrollment,
          reviews: courseReviews
        };
      });

      setCourses(coursesWithEnrollment);
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleBookmark = async (courseId: string) => {
    try {
      if (!user?.id) return;

      const course = courses.find(c => c.id === courseId);
      if (!course) return;

      if (course.isBookmarked) {
        await supabase
          .from('bookmarks')
          .delete()
          .eq('user_id', user.id)
          .eq('course_id', courseId);
      } else {
        await supabase
          .from('bookmarks')
          .insert({
            user_id: user.id,
            course_id: courseId
          });
      }

      // Update local state
      setCourses(courses.map(c => 
        c.id === courseId 
          ? { ...c, isBookmarked: !c.isBookmarked }
          : c
      ));
    } catch (error) {
      console.error('Error toggling bookmark:', error);
    }
  };

  const enrollInCourse = async (courseId: string) => {
    try {
      if (!user?.id) return;

      await supabase
        .from('course_enrollments')
        .insert({
          user_id: user.id,
          course_id: courseId
        });

      // Update local state
      setCourses(courses.map(c => 
        c.id === courseId 
          ? { ...c, isEnrolled: true, progress: 0 }
          : c
      ));
    } catch (error) {
      console.error('Error enrolling in course:', error);
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourse || !user?.id) return;

    try {
      const { error } = await supabase
        .from('course_reviews')
        .insert({
          user_id: user.id,
          course_id: selectedCourse.id,
          rating: reviewForm.rating,
          comment: reviewForm.comment
        });

      if (error) throw error;

      // Refresh courses to show new review
      await fetchCourses();
      setShowReviewForm(false);
      setSelectedCourse(null);
      setReviewForm({ rating: 5, comment: '' });
    } catch (error) {
      console.error('Error submitting review:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p>Loading courses...</p>
        </div>
      </div>
    );
  }

  const filteredCourses = courses.filter(course => {
    const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesEnrollment = !showEnrolledOnly || course.isEnrolled;
    
    return matchesLevel && matchesSearch && matchesEnrollment;
  });

  return (
    <>
      <section className="pt-24 pb-12 bg-gradient-to-r from-primary-900 to-primary-800 text-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">Trading Courses</h1>
            <p className="text-lg text-gray-200">
              Master trading with our comprehensive course library
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          {/* User Stats Dashboard */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Your Learning Progress</h2>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="rounded-full bg-success-100 p-3 w-12 h-12 flex items-center justify-center mx-auto mb-3">
                    <CheckCircle size={24} className="text-success-600" />
                  </div>
                  <div className="text-2xl font-bold text-success-600">{userStats.coursesCompleted}</div>
                  <div className="text-sm text-gray-600">Courses Completed</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="rounded-full bg-primary-100 p-3 w-12 h-12 flex items-center justify-center mx-auto mb-3">
                    <Clock size={24} className="text-primary-600" />
                  </div>
                  <div className="text-2xl font-bold text-primary-600">{userStats.totalHoursLearned}</div>
                  <div className="text-sm text-gray-600">Hours Learned</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="rounded-full bg-warning-100 p-3 w-12 h-12 flex items-center justify-center mx-auto mb-3">
                    <Award size={24} className="text-warning-600" />
                  </div>
                  <div className="text-2xl font-bold text-warning-600">{userStats.certificatesEarned}</div>
                  <div className="text-sm text-gray-600">Certificates</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="rounded-full bg-accent-100 p-3 w-12 h-12 flex items-center justify-center mx-auto mb-3">
                    <Calendar size={24} className="text-accent-600" />
                  </div>
                  <div className="text-2xl font-bold text-accent-600">{userStats.currentStreak}</div>
                  <div className="text-sm text-gray-600">Day Streak</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="rounded-full bg-secondary-100 p-3 w-12 h-12 flex items-center justify-center mx-auto mb-3">
                    <BarChart3 size={24} className="text-secondary-600" />
                  </div>
                  <div className="text-2xl font-bold text-secondary-600">{userStats.averageScore}%</div>
                  <div className="text-sm text-gray-600">Average Score</div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Filters and Search */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <div className="flex flex-wrap items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                  <input
                    type="text"
                    placeholder="Search courses..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>

                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="all">All Levels</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>

                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={showEnrolledOnly}
                    onChange={(e) => setShowEnrolledOnly(e.target.checked)}
                    className="mr-2 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-sm text-gray-700">My Courses Only</span>
                </label>
              </div>

              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Download size={16} className="mr-2" />
                  Export Progress
                </Button>
                <Button variant="outline" size="sm">
                  <Filter size={16} className="mr-2" />
                  More Filters
                </Button>
              </div>
            </div>
          </div>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img 
                    src={course.image_url || 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'} 
                    alt={course.title}
                    className="w-full h-48 object-cover"
                  />
                  <button
                    onClick={() => toggleBookmark(course.id)}
                    className="absolute top-3 right-3 p-2 rounded-full bg-white bg-opacity-90 hover:bg-opacity-100 transition-all"
                  >
                    {course.isBookmarked ? (
                      <BookmarkCheck size={18} className="text-primary-600" />
                    ) : (
                      <Bookmark size={18} className="text-gray-600" />
                    )}
                  </button>
                  
                  {course.isEnrolled && (
                    <div className="absolute bottom-3 left-3 right-3">
                      <div className="bg-white bg-opacity-90 rounded-full p-2">
                        <div className="flex justify-between items-center text-xs mb-1">
                          <span className="font-medium">Progress</span>
                          <span className="font-medium">{course.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${course.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={cn(
                          "px-2 py-1 text-xs font-medium rounded-full",
                          course.level === 'beginner' ? "bg-green-100 text-green-800" :
                          course.level === 'intermediate' ? "bg-yellow-100 text-yellow-800" :
                          "bg-red-100 text-red-800"
                        )}>
                          {course.level.charAt(0).toUpperCase() + course.level.slice(1)}
                        </span>
                        {course.certificate_available && (
                          <Award size={16} className="text-warning-600" title="Certificate Available" />
                        )}
                      </div>
                      <CardTitle className="text-lg leading-tight">{course.title}</CardTitle>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm line-clamp-2">{course.description}</p>
                </CardHeader>

                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span className="flex items-center">
                        <Users size={14} className="mr-1" />
                        {course.instructor}
                      </span>
                      <div className="flex items-center">
                        <Star size={14} className="mr-1 text-yellow-400 fill-current" />
                        {course.rating}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span className="flex items-center">
                        <Clock size={14} className="mr-1" />
                        {course.duration}
                      </span>
                      <span className="flex items-center">
                        <BookOpen size={14} className="mr-1" />
                        {course.lessons_count} lessons
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {course.tags.slice(0, 3).map((tag, index) => (
                        <span 
                          key={index}
                          className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Reviews Section */}
                    {course.reviews && course.reviews.length > 0 && (
                      <div className="pt-3 border-t border-gray-200">
                        <h4 className="text-sm font-medium mb-2">Recent Reviews</h4>
                        <div className="space-y-2 max-h-32 overflow-y-auto">
                          {course.reviews.slice(0, 2).map((review) => (
                            <div key={review.id} className="text-xs">
                              <div className="flex items-center mb-1">
                                <div className="flex">
                                  {[...Array(5)].map((_, i) => (
                                    <svg
                                      key={i}
                                      className={`w-3 h-3 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                                      fill="currentColor"
                                      viewBox="0 0 20 20"
                                    >
                                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                  ))}
                                </div>
                                <span className="ml-2 text-gray-600">
                                  {review.profiles?.first_name} {review.profiles?.last_name}
                                </span>
                              </div>
                              <p className="text-gray-600 line-clamp-2">{review.comment}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="pt-3 border-t border-gray-200">
                      <div className="flex items-center justify-between">
                        <div className="text-2xl font-bold text-primary-600">
                          ${course.price}
                        </div>
                        <div className="flex gap-2">
                          {course.isEnrolled ? (
                            <>
                              <Button size="sm" variant="primary">
                                <Play size={14} className="mr-1" />
                                Continue
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => {
                                  setSelectedCourse(course);
                                  setShowReviewForm(true);
                                }}
                              >
                                Review
                              </Button>
                              {course.progress === 100 && course.certificate_available && (
                                <Button size="sm" variant="outline">
                                  <Download size={14} className="mr-1" />
                                  Certificate
                                </Button>
                              )}
                            </>
                          ) : (
                            <Button 
                              size="sm" 
                              variant="primary"
                              onClick={() => enrollInCourse(course.id)}
                            >
                              Enroll Now
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Review Form Modal */}
          {showReviewForm && selectedCourse && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
                <h3 className="text-lg font-semibold mb-4">Review: {selectedCourse.title}</h3>
                <form onSubmit={handleReviewSubmit}>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                    <div className="flex space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewForm({...reviewForm, rating: star})}
                          className={`w-8 h-8 ${star <= reviewForm.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                        >
                          <svg fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Comment</label>
                    <textarea
                      value={reviewForm.comment}
                      onChange={(e) => setReviewForm({...reviewForm, comment: e.target.value})}
                      rows={4}
                      className="block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-primary-500 focus:outline-none focus:ring-primary-500"
                      placeholder="Share your thoughts about this course..."
                      required
                    />
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setShowReviewForm(false);
                        setSelectedCourse(null);
                        setReviewForm({ rating: 5, comment: '' });
                      }}
                    >
                      Cancel
                    </Button>
                    <Button type="submit">Submit Review</Button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {filteredCourses.length === 0 && (
            <div className="text-center py-12">
              <BookOpen size={48} className="mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-medium text-gray-900 mb-2">No courses found</h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your search criteria or browse all available courses.
              </p>
              <Button onClick={() => {
                setSearchQuery('');
                setSelectedLevel('all');
                setShowEnrolledOnly(false);
              }}>
                Clear Filters
              </Button>
            </div>
          )}

          {/* Performance Reports Section */}
          <div className="mt-16">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="mr-2" size={20} />
                  Learning Performance Report
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary-600 mb-2">92%</div>
                    <div className="text-sm text-gray-600">Course Completion Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-success-600 mb-2">4.7</div>
                    <div className="text-sm text-gray-600">Average Quiz Score</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-warning-600 mb-2">28</div>
                    <div className="text-sm text-gray-600">Study Hours This Month</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-secondary-600 mb-2">15</div>
                    <div className="text-sm text-gray-600">Learning Streak (Days)</div>
                  </div>
                </div>
                
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h4 className="font-medium mb-4">Recent Achievements</h4>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <Award className="text-warning-600 mr-3" size={20} />
                      <div>
                        <div className="font-medium">Forex Trading Masterclass Completed</div>
                        <div className="text-sm text-gray-600">Earned certificate with 95% score</div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="text-success-600 mr-3" size={20} />
                      <div>
                        <div className="font-medium">15-Day Learning Streak</div>
                        <div className="text-sm text-gray-600">Consistent daily progress</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>
    </>
  );
}