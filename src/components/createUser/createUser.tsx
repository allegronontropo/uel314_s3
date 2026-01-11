import React, { useState } from 'react';
import type { CreateUserDto } from '../../types/User';

interface CreateUserProps {
  onCreateUser: (userData: CreateUserDto) => Promise<void>;
  loading: boolean;
}

const CreateUser: React.FC<CreateUserProps> = ({ onCreateUser, loading }) => {
  const [formData, setFormData] = useState<CreateUserDto>({
    firstname: '',
    lastname: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstname.trim() || !formData.lastname.trim()) {
      alert('Veuillez remplir tous les champs');
      return;
    }
    await onCreateUser(formData);
    setFormData({ firstname: '', lastname: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="create-user">
      <h2>Créer un nouvel utilisateur</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="firstname">Prénom:</label>
          <input
            type="text"
            id="firstname"
            name="firstname"
            value={formData.firstname}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="lastname">Nom:</label>
          <input
            type="text"
            id="lastname"
            name="lastname"
            value={formData.lastname}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Création...' : 'Créer'}
        </button>
      </form>
    </div>
  );
};

export default CreateUser;