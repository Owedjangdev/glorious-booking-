import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-28 text-center">
      <p className="font-serif text-6xl text-or">404</p>
      <h1 className="mt-4 font-serif text-2xl text-noir">Page introuvable</h1>
      <p className="mt-2 text-gray-600">
        La page que vous cherchez n’existe pas ou a été déplacée.
      </p>
      <Link to="/" className="mt-8">
        <Button>Retour à l’accueil</Button>
      </Link>
    </div>
  );
}
