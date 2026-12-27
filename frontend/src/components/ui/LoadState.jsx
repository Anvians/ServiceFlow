import { errorMessage } from '../../api/client.js';
import Button from './Button.jsx';

export default function LoadState({ loading, error, reload }) {
  if (loading)
    return (
      <p role="status" className="py-8 text-center">
        Loading…
      </p>
    );
  if (!error) return null;
  return (
    <div role="alert" className="py-8 text-center">
      <p>{errorMessage(error)}</p>
      <Button variant="secondary" className="mt-3" onClick={reload}>
        Try again
      </Button>
    </div>
  );
}
