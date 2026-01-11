// src/components/UserList/UserList.tsx
import React from 'react';
import { useUsers } from '../../hooks/useUsers';
import { Link } from 'react-router-dom';
import './UserList.css';

const UserList: React.FC = () => {
  const { users, loading, error, deleteUser } = useUsers();

  const handleDelete = async (id: number, firstname: string, lastname: string) => {
    if (window.confirm(`Voulez-vous vraiment supprimer l'utilisateur "${firstname} ${lastname}" ?`)) {
      try {
        await deleteUser(id);
        alert('Utilisateur supprimé avec succès');
      } catch {
        alert('Erreur lors de la suppression');
      }
    }
  };

  if (loading) return <div className="loading">Chargement des utilisateurs...</div>;
  if (error) return <div className="error">Erreur: {error}</div>;

  return (
    <div className="user-list-container">
      <h2>Liste des Utilisateurs</h2>

      {users.length === 0 ? (
        <div className="no-users">
          <p>Aucun utilisateur trouvé</p>
          <Link to="/users/create" className="create-link">Créer le premier utilisateur</Link>
        </div>
      ) : (
        <div className="users-table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Prénom</th>
                <th>Nom</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.firstname}</td>
                  <td>{user.lastname}</td>
                  <td className="actions-cell">
                    <Link to={`/users/${user.id}`} className="btn-view">Voir</Link>
                    <Link to={`/users/${user.id}/edit`} className="btn-edit">Modifier</Link>
                    <button 
                      onClick={() => handleDelete(user.id, user.firstname, user.lastname)}
                      className="btn-delete"
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="create-button-container">
        <Link to="/users/create" className="create-button">
          + Créer un nouvel utilisateur
        </Link>
      </div>
    </div>
  );
};

export default UserList;
