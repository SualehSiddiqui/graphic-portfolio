
import { useState } from "react";
import { ArrowUpRight, UploadCloud, X } from "lucide-react";
import "./style.css";
import { Footer, Hero } from "../../components";
import { Reviews } from "../../Sections";
import { useDispatch } from "react-redux";
import { show as showSpinner, hide as hideSpinner } from "../../Store/spinnerSlice.js";
import testimonialService from "../../Services/Testimonial.js";

const Testimonials = () => {
    const dispatch = useDispatch();

    const [formData, setFormData] = useState({
        name: "",
        title: "",
        description: "",
    });

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleImage = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert("Image size must be below 5MB.");
            return;
        }

        setImage(file);
        setPreview(URL.createObjectURL(file));
    };

    const removeImage = () => {
        if (preview) URL.revokeObjectURL(preview);

        setImage(null);
        setPreview("");
    };

    const resetFunction = () => {
        setFormData({
            name: "",
            title: "",
            description: "",
        });
        setImage(null);
    }


    const handleAdd = async (e) => {
        e.preventDefault()

        if (!image) {
            Swal.fire({
                icon: "error",
                title: "No File...",
                text: "Image File is required.",
            });
        }

        const testimonialData = {
            name: formData.name,
            position: formData.position,
            title: formData.title,
            description: formData.description,
        };

        dispatch(showSpinner());

        try {
            // First, create the testimonial
            const result = await testimonialService.addTestimonial(
                testimonialData
            );

            const createdTestimonial = result.testimonial || {};

            if (!createdTestimonial._id) {
                throw new Error("Testimonial ID was not returned.");
            }

            // Upload image only if a new image was selected
            if (image instanceof File) {
                await fileUpload(createdTestimonial._id, image);
            }

            // Reset after successful creation and image upload
            resetFunction();

            Swal.fire({
                icon: "success",
                title: "Testimonial Added",
                text: "Testimonial added successfully",
            });

        } catch (error) {
            console.error("Add testimonial error:", error);

            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: error.message || "Something went wrong.",
            });

        } finally {
            dispatch(hideSpinner());
        }
    };


    const fileUpload = async (testimonialId, file) => {
        try {
            return await testimonialService.uploadImage(
                testimonialId,
                file
            );
        } catch (error) {
            console.error("Testimonial image upload error:", error);

            throw new Error(
                error.response?.data?.message ||
                error.message ||
                "Failed to upload testimonial image."
            );
        }
    };



    return (
        <>
            <Hero />
            <Reviews />
            <section className="testimonial-form-section" id="share-experience">
                <div className="testimonial-form-container">

                    <div className="testimonial-form-header">
                        <span className="testimonial-form-eyebrow">
                            <span className="testimonial-form-dot" />
                            09 — SHARE YOUR EXPERIENCE
                        </span>

                        <h2>
                            LET'S HEAR YOUR
                            <br />
                            <span>STORY.</span>
                        </h2>

                        <p>
                            Worked together? I'd love to hear about your
                            experience. Share a few words about our
                            collaboration.
                        </p>
                    </div>

                    <form
                        className="testimonial-form"
                        onSubmit={handleAdd}
                    >


                        <div className="testimonial-field">
                            <label htmlFor="testimonial-name">
                                YOUR NAME
                            </label>

                            <input
                                id="testimonial-name"
                                type="text"
                                name="name"
                                placeholder="Enter your name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>


                        <div className="testimonial-field">
                            <label htmlFor="testimonial-title">
                                TESTIMONIAL TITLE
                            </label>

                            <input
                                id="testimonial-title"
                                type="text"
                                name="title"
                                placeholder="Give your experience a title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                                maxLength={100}
                            />
                        </div>

                        <div className="testimonial-field">
                            <label htmlFor="testimonial-description">
                                YOUR EXPERIENCE
                            </label>

                            <textarea
                                id="testimonial-description"
                                name="description"
                                placeholder="Tell us about your experience working together..."
                                value={formData.description}
                                onChange={handleChange}
                                required
                                rows={6}
                                maxLength={1000}
                            />

                            <span className="testimonial-char-count">
                                {formData.description.length} / 1000
                            </span>
                        </div>

                        <div className="testimonial-field">
                            <label>PROFILE IMAGE</label>

                            {!preview ? (
                                <label
                                    className="testimonial-upload"
                                    htmlFor="testimonial-image"
                                >
                                    <UploadCloud size={25} />

                                    <span>
                                        <strong>Click to upload</strong>
                                        {" "}or drag and drop
                                    </span>

                                    <small>
                                        JPG, PNG or WEBP · Max 5MB
                                    </small>
                                </label>
                            ) : (
                                <div className="testimonial-upload-preview">
                                    <img src={preview} alt="Profile preview" />

                                    <button
                                        type="button"
                                        onClick={removeImage}
                                        aria-label="Remove image"
                                    >
                                        <X size={17} />
                                    </button>
                                </div>
                            )}

                            <input
                                id="testimonial-image"
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleImage}
                                hidden
                            />
                        </div>

                        <div className="testimonial-form-footer">

                            <p>
                                Your testimonial will be reviewed before
                                appearing on the website.
                            </p>

                            <button
                                type="submit"
                                className="testimonial-submit"
                            >
                                SUBMIT TESTIMONIAL
                                <ArrowUpRight size={18} />
                            </button>

                        </div>

                    </form>

                </div>
            </section>
            <Footer />
        </>
    );
};

export default Testimonials;
