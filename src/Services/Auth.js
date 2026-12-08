import axios from "axios";
import Cookie from "js-cookie";

class AuthService {
    constructor() {
        this.api = axios.create({
            baseURL: `${import.meta.env.VITE_API_URL}/auth`,
            headers: {
                'Content-Type': 'application/json'
            }
        });

        this.api.interceptors.request.use(
            config => {
                const token = Cookie.get('token');
                if (token) {
                    config.headers['Authorization'] = `Bearer ${token}`;
                }
                return config;
            },
            error => Promise.reject(error)
        );
    }

    async loginUser(name, password) {
        try {
            const response = await this.api.post("/", { name, password });
            return response.data;
        } catch (error) {
            this.handleError(error);
        }
    }

    async getCurrentUser() {
        try {
            const user = Cookie.get('user') ? JSON.parse(Cookie.get('user')) : undefined;
            return user;
        } catch (error) {
            this.handleError(error);
        }
    }

    async updateUserPassword(name, oldPassword, newPassword) {
        try {
            const response = await this.api.get(`/password/${name}/${oldPassword}/${newPassword}`);
            return response.data;
        } catch (error) {
            this.handleError(error);
        }
    }

    async getNotifications(id) {
        try {
            const res = await this.api.get(`/notifications/${id}`);
            return res.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    async deleteNotification(teamLeaderId, notificationId) {
        try {
            const res = await this.api.delete(`/notifications/${teamLeaderId}/${notificationId}`);
            return res.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    handleError(error) {
        if (error.response) {
            console.error("API Error Response:", error.response.data);
            throw new Error(error.response.data.message || "Something went wrong");
        } else if (error.request) {
            console.error("No Response:", error.request);
            throw new Error("No response received from the server");
        } else {
            console.error("Request Error:", error.message);
            throw new Error(error.message || "An error occurred while making the request");
        }
    }
}

const authService = new AuthService();
export default authService;
