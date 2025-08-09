import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { Search, Home } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-7xl font-bold text-gray-900 mb-6">404</h1>
          <p className="text-3xl font-semibold text-gray-800 mb-6">Page Not Found</p>
          <p className="text-lg text-gray-600 mb-8">
            The page you are looking for doesn't exist or has been moved.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
            <Link to="/">
              <Button variant="primary" className="w-full sm:w-auto">
                <Home size={16} className="mr-2" />
                Go Home
              </Button>
            </Link>
            <Link to="/support">
              <Button variant="outline" className="w-full sm:w-auto">
                <Search size={16} className="mr-2" />
                Search Site
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}