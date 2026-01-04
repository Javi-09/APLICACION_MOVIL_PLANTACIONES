// core/useCases/AuthenticationUseCase.js
//Este archivo define el caso de uso AuthenticationUseCase, que contiene la lógica de autenticación
import { getUsuarioByUsername } from '../../data/Usuarios';
import User from '../entities/User';

export default class AuthenticationUseCase {
  constructor() {
    // Puedes realizar configuraciones necesarias aquí.
  }

  authenticateUser(username, password) {
    const usuario = getUsuarioByUsername(username);

    if (usuario && usuario.password === password) {
      return new User(usuario.username, usuario.password);
    } else {
      return null;
    }
  }
}