import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useUsers } from '../../hooks/useUsers';
import type { UpdateUserDto } from '../../types/User';
import './UpdateUser.css';

const UpdateUser: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { fetchUser, updateUser } = useUsers();
  
  const [formData, setFormData] = useState<UpdateUserDto>({
    firstname: '',
    lastname: '',
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const loadUser = async () => {
      if (id) {
        setLoading(true);
        const user = await fetchUser(parseInt(id));
        if (user) {
          setFormData({
            firstname: user.firstname,
            lastname: user.lastname,
          });
        }
        setLoading(false);
      }
    };
    
    loadUser();
  }, [id, fetchUser]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!id) return;
    
    setSubmitting(true);
    
    try {
      await updateUser(parseInt(id), formData);
      alert('Utilisateur mis à jour avec succès !');
      navigate('/');
    } catch (error) {
      alert('Erreur lors de la mise à jour de l\'utilisateur');
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (loading) return <div className="loading">Chargement de l'utilisateur...</div>;

  return (
    <div className="update-user-container">
      <div className="update-user-card">
        <h2>Modifier l'utilisateur #{id}</h2>
        
        <form onSubmit={handleSubmit} className="update-user-form">
          <div className="form-group">
            <label htmlFor="firstname">Prénom</label>
            <input
              type="text"
              id="firstname"
              name="firstname"
              value={formData.firstname}
              onChange={handleChange}
              required
              placeholder="Entrez le prénom"
              disabled={submitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="lastname">Nom</label>
            <input
              type="text"
              id="lastname"
              name="lastname"
              value={formData.lastname}
              onChange={handleChange}
              required
              placeholder="Entrez le nom"
              disabled={submitting}
            />
          </div>

          <div className="form-actions">
            <button 
              type="button"
              onClick={() => navigate('/')}
              className="cancel-btn"
              disabled={submitting}
            >
              Annuler
            </button>
            
            <button 
              type="submit" 
              disabled={submitting}
              className="submit-btn"
            >
              {submitting ? (
                <>
                  <span className="spinner"></span>
                  Mise à jour...
                </>
              ) : 'Mettre à jour'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateUser;