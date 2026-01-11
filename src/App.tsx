// App.tsx
import React from 'react';
import { Routes, Route, Navigate, useParams, useNavigate } from 'react-router-dom';
import { useUsers } from './hooks/useUsers';
import UserList from './components/UserList/UserList';
import UserDetails from './components/getOneUser/getOneUser';
import CreateUser from './components/createUser/createUser';
import UpdateUser from './components/updateUser/updateUser';
import DeleteUser from './components/deleteUser/deleteUser';
import './App.css';

// Wrapper for user details page
const UserDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { fetchUser, selectedUser, loading } = useUsers();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (id) fetchUser(Number(id));
  }, [id, fetchUser]);

  if (loading) return <div>Chargement...</div>;
  if (!selectedUser) return <div>Utilisateur non trouvé</div>;

  return (
    <UserDetails
      user={selectedUser}
      onEdit={() => navigate(`/users/${selectedUser.id}/edit`)}
      loading={loading}
    />
  );
};

// Wrapper for update/delete page
const UpdateUserPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { fetchUser, selectedUser, updateUser, deleteUser, loading } = useUsers();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (id) fetchUser(Number(id));
  }, [id, fetchUser]);

  if (loading) return <div>Chargement...</div>;
  if (!selectedUser) return <div>Utilisateur non trouvé</div>;

  const handleUpdate = async (userData: any) => {
    await updateUser(selectedUser.id, userData);
    navigate(`/users/${selectedUser.id}`);
  };

  const handleDelete = async () => {
    await deleteUser(selectedUser.id);
    navigate('/users');
  };

  return (
    <div>
      <UpdateUser />
      <DeleteUser user={selectedUser} onDeleteUser={handleDelete} loading={loading} />
    </div>
  );
};

// Wrapper for create user page
const CreateUserPage: React.FC = () => {
  const { createUser, loading } = useUsers();
  const navigate = useNavigate();

  const handleCreate = async (userData: any) => {
    await createUser(userData);
    navigate('/users'); // go to list after creation
  };

  return <CreateUser onCreateUser={handleCreate} loading={loading} />;
};

const App: React.FC = () => {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Gestion des Utilisateurs</h1>
      </header>

      <main className="app-main">
        <Routes>
          {/* Redirect root to /users */}
          <Route path="/" element={<Navigate to="/users" />} />

          {/* Users list */}
          <Route path="/users" element={<UserList />} />

          {/* Create user */}
          <Route path="/users/create" element={<CreateUserPage />} />

          {/* User details */}
          <Route path="/users/:id" element={<UserDetailsPage />} />

          {/* Update/delete user */}
          <Route path="/users/:id/edit" element={<UpdateUserPage />} />

          {/* Fallback for unknown routes */}
          <Route path="*" element={<div>Page non trouvée</div>} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
