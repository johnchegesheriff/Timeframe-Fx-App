import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Container } from '../components/ui/Container';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { 
  Users, 
  BookOpen, 
  DollarSign, 
  TrendingUp, 
  Shield, 
  Settings,
  Eye,
  Edit,
  Trash2,
  Plus,
  Search,
  Filter,
  Download,
  MessageSquare,
  CreditCard,
  FileText,
  Activity,
  UserCheck,
  UserX,
  Crown,
  Calendar,
  BarChart3,
  PieChart,
  Save,
  X
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface Course {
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
}

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author_id: string;
  image_url?: string;
  categories: string[];
  tags: string[];
  read_time?: string;
  is_published: boolean;
  published_at?: string;
  created_at: string;
  updated_at: string;
}

interface User {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  role: 'student' | 'admin';
  is_active: boolean;
  created_at: string;
}

export default function AdminDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  // Data states
  const [courses, setCourses] = useState<Course[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  // Form states
  const [showCourseForm, setShowCourseForm] = useState(false);
  const [showBlogForm, setShowBlogForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);

  // Course form data
  const [courseForm, setCourseForm] = useState({
    title: '',
    description: '',
    instructor: '',
    duration: '',
    lessons_count: 0,
    level: 'beginner' as 'beginner' | 'intermediate' | 'advanced',
    price: 0,
    image_url: '',
    certificate_available: false,
    tags: '',
    is_published: false
  });

  // Blog form data
  const [blogForm, setBlogForm] = useState({
    title: '',
    excerpt: '',
    content: '',
    image_url: '',
    categories: '',
    tags: '',
    read_time: '',
    is_published: false
  });

  // Mock stats
  const stats = {
    totalUsers: 15847,
    activeUsers: 12456,
    totalCourses: courses.length,
    totalRevenue: 284750,
    monthlyGrowth: 12.5,
    conversionRate: 8.3
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        fetchCourses(),
        fetchBlogPosts(),
        fetchUsers()
      ]);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCourses = async () => {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    setCourses(data || []);
  };

  const fetchBlogPosts = async () => {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    setBlogPosts(data || []);
  };

  const fetchUsers = async () => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    setUsers(data || []);
  };

  // Course management functions
  const handleCourseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const courseData = {
        ...courseForm,
        tags: courseForm.tags.split(',').map(tag => tag.trim()).filter(Boolean),
        lessons_count: Number(courseForm.lessons_count),
        price: Number(courseForm.price)
      };

      if (editingCourse) {
        const { error } = await supabase
          .from('courses')
          .update(courseData)
          .eq('id', editingCourse.id);
        
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('courses')
          .insert([courseData]);
        
        if (error) throw error;
      }

      await fetchCourses();
      resetCourseForm();
    } catch (error) {
      console.error('Error saving course:', error);
      alert('Error saving course. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleEditCourse = (course: Course) => {
    setEditingCourse(course);
    setCourseForm({
      title: course.title,
      description: course.description,
      instructor: course.instructor,
      duration: course.duration,
      lessons_count: course.lessons_count,
      level: course.level,
      price: course.price,
      image_url: course.image_url || '',
      certificate_available: course.certificate_available,
      tags: course.tags.join(', '),
      is_published: course.is_published
    });
    setShowCourseForm(true);
  };

  const handleDeleteCourse = async (courseId: string) => {
    if (!confirm('Are you sure you want to delete this course?')) return;

    try {
      const { error } = await supabase
        .from('courses')
        .delete()
        .eq('id', courseId);
      
      if (error) throw error;
      await fetchCourses();
    } catch (error) {
      console.error('Error deleting course:', error);
      alert('Error deleting course. Please try again.');
    }
  };

  const resetCourseForm = () => {
    setCourseForm({
      title: '',
      description: '',
      instructor: '',
      duration: '',
      lessons_count: 0,
      level: 'beginner',
      price: 0,
      image_url: '',
      certificate_available: false,
      tags: '',
      is_published: false
    });
    setEditingCourse(null);
    setShowCourseForm(false);
  };

  // Blog management functions
  const handleBlogSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const blogData = {
        ...blogForm,
        author_id: user?.id,
        categories: blogForm.categories.split(',').map(cat => cat.trim()).filter(Boolean),
        tags: blogForm.tags.split(',').map(tag => tag.trim()).filter(Boolean),
        published_at: blogForm.is_published ? new Date().toISOString() : null
      };

      if (editingBlog) {
        const { error } = await supabase
          .from('blog_posts')
          .update(blogData)
          .eq('id', editingBlog.id);
        
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('blog_posts')
          .insert([blogData]);
        
        if (error) throw error;
      }

      await fetchBlogPosts();
      resetBlogForm();
    } catch (error) {
      console.error('Error saving blog post:', error);
      alert('Error saving blog post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleEditBlog = (blog: BlogPost) => {
    setEditingBlog(blog);
    setBlogForm({
      title: blog.title,
      excerpt: blog.excerpt,
      content: blog.content,
      image_url: blog.image_url || '',
      categories: blog.categories.join(', '),
      tags: blog.tags.join(', '),
      read_time: blog.read_time || '',
      is_published: blog.is_published
    });
    setShowBlogForm(true);
  };

  const handleDeleteBlog = async (blogId: string) => {
    if (!confirm('Are you sure you want to delete this blog post?')) return;

    try {
      const { error } = await supabase
        .from('blog_posts')
        .delete()
        .eq('id', blogId);
      
      if (error) throw error;
      await fetchBlogPosts();
    } catch (error) {
      console.error('Error deleting blog post:', error);
      alert('Error deleting blog post. Please try again.');
    }
  };

  const resetBlogForm = () => {
    setBlogForm({
      title: '',
      excerpt: '',
      content: '',
      image_url: '',
      categories: '',
      tags: '',
      read_time: '',
      is_published: false
    });
    setEditingBlog(null);
    setShowBlogForm(false);
  };

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Users</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalUsers.toLocaleString()}</p>
              </div>
              <Users className="h-8 w-8 text-primary-600" />
            </div>
            <p className="text-xs text-green-600 mt-2">+{stats.monthlyGrowth}% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Users</p>
                <p className="text-2xl font-bold text-gray-900">{stats.activeUsers.toLocaleString()}</p>
              </div>
              <Activity className="h-8 w-8 text-success-600" />
            </div>
            <p className="text-xs text-gray-500 mt-2">{((stats.activeUsers / stats.totalUsers) * 100).toFixed(1)}% engagement rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Courses</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalCourses}</p>
              </div>
              <BookOpen className="h-8 w-8 text-warning-600" />
            </div>
            <p className="text-xs text-gray-500 mt-2">Across all categories</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-900">${stats.totalRevenue.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-accent-600" />
            </div>
            <p className="text-xs text-green-600 mt-2">+15.3% from last month</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderUserManagement = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">User Management</h2>
      </div>

      <div className="flex gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <Button variant="outline">
          <Filter size={16} className="mr-2" />
          Filter
        </Button>
        <Button variant="outline">
          <Download size={16} className="mr-2" />
          Export
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Join Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {users.filter(user => 
                  user.first_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  user.last_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  user.email.toLowerCase().includes(searchQuery.toLowerCase())
                ).map((user) => (
                  <tr key={user.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{user.first_name} {user.last_name}</div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        user.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {user.role === 'admin' && <Crown size={12} className="mr-1" />}
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        user.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {user.is_active ? <UserCheck size={12} className="mr-1" /> : <UserX size={12} className="mr-1" />}
                        {user.is_active ? 'active' : 'inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(user.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-900">
                          <Eye size={16} />
                        </button>
                        <button className="text-green-600 hover:text-green-900">
                          <Edit size={16} />
                        </button>
                        <button className="text-red-600 hover:text-red-900">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderContentManagement = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Content Management</h2>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowCourseForm(true)}>
            <Plus size={16} className="mr-2" />
            Add Course
          </Button>
          <Button onClick={() => setShowBlogForm(true)}>
            <Plus size={16} className="mr-2" />
            Add Article
          </Button>
        </div>
      </div>

      {/* Course Form */}
      {showCourseForm && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              {editingCourse ? 'Edit Course' : 'Add New Course'}
              <Button variant="outline" size="sm" onClick={resetCourseForm}>
                <X size={16} />
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCourseSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Course Title"
                value={courseForm.title}
                onChange={(e) => setCourseForm({...courseForm, title: e.target.value})}
                required
              />
              
              <Input
                label="Instructor"
                value={courseForm.instructor}
                onChange={(e) => setCourseForm({...courseForm, instructor: e.target.value})}
                required
              />
              
              <Input
                label="Duration"
                value={courseForm.duration}
                onChange={(e) => setCourseForm({...courseForm, duration: e.target.value})}
                placeholder="e.g., 4 weeks"
                required
              />
              
              <Input
                label="Number of Lessons"
                type="number"
                value={courseForm.lessons_count}
                onChange={(e) => setCourseForm({...courseForm, lessons_count: parseInt(e.target.value) || 0})}
                required
              />
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Level</label>
                <select
                  value={courseForm.level}
                  onChange={(e) => setCourseForm({...courseForm, level: e.target.value as any})}
                  className="block w-full rounded-md border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none focus:ring-primary-500"
                  required
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
              
              <Input
                label="Price ($)"
                type="number"
                step="0.01"
                value={courseForm.price}
                onChange={(e) => setCourseForm({...courseForm, price: parseFloat(e.target.value) || 0})}
                required
              />
              
              <Input
                label="Image URL"
                value={courseForm.image_url}
                onChange={(e) => setCourseForm({...courseForm, image_url: e.target.value})}
                placeholder="https://example.com/image.jpg"
              />
              
              <Input
                label="Tags (comma separated)"
                value={courseForm.tags}
                onChange={(e) => setCourseForm({...courseForm, tags: e.target.value})}
                placeholder="forex, trading, beginner"
              />
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={courseForm.description}
                  onChange={(e) => setCourseForm({...courseForm, description: e.target.value})}
                  rows={4}
                  className="block w-full rounded-md border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none focus:ring-primary-500"
                  required
                />
              </div>
              
              <div className="flex items-center space-x-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={courseForm.certificate_available}
                    onChange={(e) => setCourseForm({...courseForm, certificate_available: e.target.checked})}
                    className="mr-2 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  Certificate Available
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={courseForm.is_published}
                    onChange={(e) => setCourseForm({...courseForm, is_published: e.target.checked})}
                    className="mr-2 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  Published
                </label>
              </div>
              
              <div className="md:col-span-2 flex gap-2">
                <Button type="submit" disabled={loading}>
                  <Save size={16} className="mr-2" />
                  {editingCourse ? 'Update Course' : 'Create Course'}
                </Button>
                <Button type="button" variant="outline" onClick={resetCourseForm}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Blog Form */}
      {showBlogForm && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              {editingBlog ? 'Edit Blog Post' : 'Add New Blog Post'}
              <Button variant="outline" size="sm" onClick={resetBlogForm}>
                <X size={16} />
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleBlogSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Post Title"
                value={blogForm.title}
                onChange={(e) => setBlogForm({...blogForm, title: e.target.value})}
                required
              />
              
              <Input
                label="Read Time"
                value={blogForm.read_time}
                onChange={(e) => setBlogForm({...blogForm, read_time: e.target.value})}
                placeholder="5 min read"
              />
              
              <Input
                label="Image URL"
                value={blogForm.image_url}
                onChange={(e) => setBlogForm({...blogForm, image_url: e.target.value})}
                placeholder="https://example.com/image.jpg"
              />
              
              <Input
                label="Categories (comma separated)"
                value={blogForm.categories}
                onChange={(e) => setBlogForm({...blogForm, categories: e.target.value})}
                placeholder="trading, analysis, education"
              />
              
              <Input
                label="Tags (comma separated)"
                value={blogForm.tags}
                onChange={(e) => setBlogForm({...blogForm, tags: e.target.value})}
                placeholder="forex, tips, strategy"
              />
              
              <div className="flex items-center">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={blogForm.is_published}
                    onChange={(e) => setBlogForm({...blogForm, is_published: e.target.checked})}
                    className="mr-2 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  Published
                </label>
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Excerpt</label>
                <textarea
                  value={blogForm.excerpt}
                  onChange={(e) => setBlogForm({...blogForm, excerpt: e.target.value})}
                  rows={3}
                  className="block w-full rounded-md border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none focus:ring-primary-500"
                  required
                />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
                <textarea
                  value={blogForm.content}
                  onChange={(e) => setBlogForm({...blogForm, content: e.target.value})}
                  rows={10}
                  className="block w-full rounded-md border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none focus:ring-primary-500"
                  required
                />
              </div>
              
              <div className="md:col-span-2 flex gap-2">
                <Button type="submit" disabled={loading}>
                  <Save size={16} className="mr-2" />
                  {editingBlog ? 'Update Post' : 'Create Post'}
                </Button>
                <Button type="button" variant="outline" onClick={resetBlogForm}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Course Management</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {courses.map((course) => (
                <div key={course.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-medium">{course.title}</h4>
                    <p className="text-sm text-gray-600">{course.students_count} students • ${course.price}</p>
                    <p className="text-xs text-gray-500">
                      {course.is_published ? 'Published' : 'Draft'} • {course.level}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEditCourse(course)}
                      className="text-green-600 hover:text-green-900"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDeleteCourse(course.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Blog Management</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {blogPosts.map((post) => (
                <div key={post.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-medium">{post.title}</h4>
                    <p className="text-sm text-gray-600">{post.categories.join(', ')}</p>
                    <p className="text-xs text-gray-500">
                      {post.is_published ? 'Published' : 'Draft'} • {new Date(post.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEditBlog(post)}
                      className="text-green-600 hover:text-green-900"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDeleteBlog(post.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <BarChart3 size={16} /> },
    { id: 'users', label: 'User Management', icon: <Users size={16} /> },
    { id: 'content', label: 'Content Management', icon: <BookOpen size={16} /> },
    { id: 'analytics', label: 'Analytics', icon: <PieChart size={16} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={16} /> },
  ];

  return (
    <>
      <section className="pt-24 pb-12 bg-gradient-to-r from-primary-900 to-primary-800 text-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">Admin Dashboard</h1>
            <p className="text-lg text-gray-200">
              Welcome back, {user?.first_name}! Manage your platform from here.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="lg:w-1/4">
              <Card className="sticky top-24">
                <CardContent className="p-4">
                  <nav className="space-y-2">
                    {tabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center px-3 py-2 text-left rounded-md transition-colors ${
                          activeTab === tab.id
                            ? 'bg-primary-100 text-primary-800'
                            : 'hover:bg-gray-100 text-gray-700'
                        }`}
                      >
                        {tab.icon}
                        <span className="ml-2">{tab.label}</span>
                      </button>
                    ))}
                  </nav>
                </CardContent>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:w-3/4">
              {activeTab === 'overview' && renderOverview()}
              {activeTab === 'users' && renderUserManagement()}
              {activeTab === 'content' && renderContentManagement()}
              {activeTab === 'analytics' && (
                <div className="text-center py-12">
                  <PieChart size={48} className="mx-auto text-gray-400 mb-4" />
                  <h3 className="text-xl font-medium text-gray-900 mb-2">Analytics Dashboard</h3>
                  <p className="text-gray-600">Advanced analytics and reporting features coming soon.</p>
                </div>
              )}
              {activeTab === 'settings' && (
                <div className="text-center py-12">
                  <Settings size={48} className="mx-auto text-gray-400 mb-4" />
                  <h3 className="text-xl font-medium text-gray-900 mb-2">System Settings</h3>
                  <p className="text-gray-600">Platform configuration and security settings.</p>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}