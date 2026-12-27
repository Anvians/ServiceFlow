import Button from '../components/ui/Button.jsx';

export default function NotFound() {
  return (
    <div className="px-4 py-24 text-center">
      <h1 className="text-3xl">Page not found</h1>
      <p className="mt-2">The page you are looking for does not exist.</p>
      <Button to="/" className="mt-6">
        Back to home
      </Button>
    </div>
  );
}
