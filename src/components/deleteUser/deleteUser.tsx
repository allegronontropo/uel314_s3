import React from 'react';
import type { User } from '../../types/User';

interface DeleteUserProps {
  user: User | null;
  onDeleteUser: (id: number) => Promise<void>;
  loading: boolean;
}

const DeleteUser: React.FC<DeleteUserProps> = ({ user, onDeleteUser, loading }) => {
  if (!user) return null;

  const handleDelete = async () => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer ${user.firstname} ${user.lastname} ?`)) {
      await onDeleteUser(user.id);
    }
  };

  return (
    <div className="delete-user">
      <button onClick={handleDelete} disabled={loading} className="delete-confirm-btn">
        {loading ? 'Suppression...' : `Supprimer ${user.firstname} ${user.lastname}`}
      </button>
    </div>
  );
};

export default DeleteUser;