import { currentUser, tontines, membres, contributions, notifications } from '../data/mockData';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const AUTH_KEY = 'tontine_auth';

export const authService = {
  async login(email, password) {
    await delay(800);
    if (email && password) {
      const userData = { ...currentUser, token: 'mock-jwt-token' };
      localStorage.setItem(AUTH_KEY, JSON.stringify(userData));
      return userData;
    }
    throw new Error('Email ou mot de passe incorrect');
  },

  async register(data) {
    await delay(800);
    if (data.email && data.password) {
      const userData = {
        ...currentUser,
        nom: data.nom,
        prenom: data.prenom,
        email: data.email,
        token: 'mock-jwt-token',
      };
      localStorage.setItem(AUTH_KEY, JSON.stringify(userData));
      return userData;
    }
    throw new Error("Erreur lors de l'inscription");
  },

  async forgotPassword(email) {
    await delay(800);
    if (email) {
      return { message: 'Un email de réinitialisation a été envoyé' };
    }
    throw new Error('Email introuvable');
  },

  logout() {
    localStorage.removeItem(AUTH_KEY);
  },

  getUser() {
    const data = localStorage.getItem(AUTH_KEY);
    return data ? JSON.parse(data) : null;
  },

  isAuthenticated() {
    return !!localStorage.getItem(AUTH_KEY);
  },
};

export const tontineService = {
  async getAll() {
    await delay(400);
    return [...tontines];
  },

  async getById(id) {
    await delay(300);
    const tontine = tontines.find((t) => t.id === Number(id));
    if (!tontine) throw new Error('Tontine introuvable');
    return { ...tontine };
  },

  async create(data) {
    await delay(600);
    const newTontine = {
      id: tontines.length + 1,
      ...data,
      statut: 'en_attente',
      nombreMembres: 1,
      tourActuel: 0,
      totalCollecte: 0,
      beneficiaireActuel: null,
      membres: [currentUser.id],
    };
    tontines.push(newTontine);
    return newTontine;
  },
};

export const membreService = {
  async getAll() {
    await delay(400);
    return [...membres];
  },

  async getById(id) {
    await delay(300);
    const membre = membres.find((m) => m.id === Number(id));
    if (!membre) throw new Error('Membre introuvable');
    return { ...membre };
  },
};

export const contributionService = {
  async getAll() {
    await delay(400);
    return [...contributions];
  },

  async getByTontine(tontineId) {
    await delay(300);
    return contributions.filter((c) => c.tontineId === Number(tontineId));
  },
};

export const notificationService = {
  async getAll() {
    await delay(300);
    return [...notifications];
  },

  async markAsRead(id) {
    await delay(200);
    const notification = notifications.find((n) => n.id === id);
    if (notification) notification.lue = true;
    return notification;
  },
};
