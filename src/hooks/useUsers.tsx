import { useState, useEffect, useCallback } from 'react';
import { userService } from '../services/usersApi';
import type { User, CreateUserDto, UpdateUserDto } from '../types/User';

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await userService.getAllUsers();
      setUsers(data);
    } catch (err) {
      setError('Erreur lors du chargement des utilisateurs');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchUser = useCallback(async (id: number): Promise<User | null> => {
    try {
      setLoading(true);
      const user = await userService.getOneUser(id);
      setSelectedUser(user);
      return user;
    } catch (err) {
      console.error("Erreur lors de la récupération de l'utilisateur:", err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const createUser = async (userData: CreateUserDto): Promise<User | null> => {
    try {
      const newUser = await userService.createUser(userData);
      setUsers(prev => [...prev, newUser]);
      return newUser;
    } catch (err) {
      console.error('Erreur lors de la création:', err);
      throw err;
    }
  };

  const updateUser = async (
    id: number,
    userData: UpdateUserDto
  ): Promise<User | null> => {
    try {
      const updatedUser = await userService.updateUser(id, userData);
      setUsers(prev =>
        prev.map(user => (user.id === id ? updatedUser : user))
      );
      setSelectedUser(updatedUser); 
      return updatedUser;
    } catch (err) {
      console.error('Erreur lors de la mise à jour:', err);
      throw err;
    }
  };

  const deleteUser = async (id: number): Promise<void> => {
    try {
      await userService.deleteUser(id);
      setUsers(prev => prev.filter(user => user.id !== id));
      setSelectedUser(null);
    } catch (err) {
      console.error('Erreur lors de la suppression:', err);
      throw err;
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return {
    users,
    selectedUser,
    setSelectedUser,
    loading,
    error,
    fetchUsers,
    fetchUser,
    createUser,
    updateUser,
    deleteUser,
  };
};
