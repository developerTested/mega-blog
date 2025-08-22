import conf from "./conf";
import { Client, Account, ID } from "appwrite";

class AuthService {
    client = new Client()
    account;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId)

        this.account = new Account(this.client);
    }

    /**    
     * Register a new User
     **/
    async register({ email, password, name }) {
        try {

            const userAccount = await this.account.create(ID.unique(), email, password, name);

            if (userAccount) {
                return this.login({ email, password });
            } else {
                return userAccount;
            }

        } catch (error) {
            return false
        }
    }

    /**
     * Login
     */
    async login({ email, password }) {
        try {
            return await this.account.createEmailPasswordSession(email, password)
        } catch (error) {
            throw error;
        }
    }

    /**
     * Check user logged in or not
     * @returns 
     */
    async getCurrentUser() {
        try {
            return await this.account.get();
        } catch (error) {
            console.log("Appwrite Service :: getCurrentUser :: error", error);
            throw error;
        }

        return null;
    }

    /**
     * Logout user and delete all active sessions
     */
    async logout() {
        try {
            return await this.account.deleteSessions();
        } catch (error) {
            console.log("Appwrite Service :: logout :: error", error);
        }
    }
}

export const authService = new AuthService();

export default authService