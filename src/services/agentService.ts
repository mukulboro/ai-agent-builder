import type { AgentData, SavedAgent } from '../types';

const STORAGE_KEY = 'savedAgents';
const API_URL = '/data.json';

export const agentService = {
  /**
   * Fetches the initial agent data (profiles, skills, layers)
   */
  async fetchInitialData(): Promise<AgentData> {
    const delay = Math.floor(Math.random() * 500) + 200; // Simulate network latency
    await new Promise((resolve) => setTimeout(resolve, delay));

    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`Failed to fetch system data from ${API_URL}`);
    }
    return await response.json();
  },

  /**
   * Gets all saved agents from local storage
   */
  async getSavedAgents(): Promise<SavedAgent[]> {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse saved agents from storage:', e);
      return [];
    }
  },

  /**
   * Saves a list of agents to local storage
   */
  async saveAgents(agents: SavedAgent[]): Promise<void> {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(agents));
  },

  /**
   * Generates a unique ID for a new agent
   * Hardened with crypto for Infrastructure Readiness (Rule 4/6)
   */
  generateAgentId(): string {
    return crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substr(2, 9);
  }
};
