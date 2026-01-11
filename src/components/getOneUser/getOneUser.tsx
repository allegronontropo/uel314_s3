import React from 'react';
import type { User } from '../../types/User';

interface UserDetailsProps {
  user: User | null;
  onEdit: () => void;
  loading: boolean;
}

const UserDetails: React.FC<UserDetailsProps> = ({ user, onEdit, loading }) => {
  if (loading) return (<div>Chargement...</div>);
  if (!user) return <div>Sélectionnez un utilisateur</div>;

  return (
    <div className="user-details">
      <h2>Détails de l'utilisateur</h2>
      <div className="user-info">
        <p><strong>ID:</strong> {user.id}</p>
        <p><strong>Prénom:</strong> {user.firstname}</p>
        <p><strong>Nom:</strong> {user.lastname}</p>
      </div>
      <button onClick={onEdit} className="edit-btn">
        Modifier
      </button>
    </div>
  );
};

export default UserDetails;