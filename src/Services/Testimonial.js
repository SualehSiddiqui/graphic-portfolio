import axios from "axios";
import Cookie from "js-cookie";

class TestimonialService {
    constructor() {
        this.api = axios.create({
            baseURL: `${import.meta.env.VITE_API_URL}/testimonial`,
        });

        this.api.interceptors.request.use(
            (config) => {
                const token = Cookie.get("token");

                if (token) {
                    config.headers.Authorization = `Bearer ${token}`;
                }

                return config;
            },
            (error) => Promise.reject(error)
        );
    }

    async addTestimonial(data) {
        try {
            const res = await this.api.post("/add", data);
            return res.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    async uploadImage(testimonialId, file) {
        try {
            const formData = new FormData();
            formData.append("file", file);

            const res = await this.api.post(
                `/upload?testimonialId=${testimonialId}`,
                formData
            );

            return res.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    async getTestimonials(page, size, search, status) {
        try {
            const res = await this.api.get("/all", {
                params: {
                    page,
                    size,
                    search,
                    status,
                },
            });

            return res.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    async updateTestimonial(id, data) {
        try {
            const res = await this.api.put(`/update/${id}`, data);
            return res.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    async deleteTestimonial(id) {
        try {
            const res = await this.api.delete(`/delete/${id}`);
            return res.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    handleError(error) {
        if (error.response) {
            console.error("API Error Response:", error.response.data);

            return new Error(
                error.response.data.message || "Something went wrong."
            );
        }

        if (error.request) {
            console.error("No Response:", error.request);
            return new Error("No response received from the server.");
        }

        console.error("Request Error:", error.message);

        return new Error(
            error.message || "An error occurred while making the request."
        );
    }
}

const testimonialService = new TestimonialService();

export default testimonialService;