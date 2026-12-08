
import { useState, useEffect } from "react";
import { Plus, Search, Pencil, Trash2, X, Store } from "lucide-react";
import { Table } from "../../components/index.js";
import "./ManageTestimonials.css";
import { useDispatch } from "react-redux";
import { show as showSpinner, hide as hideSpinner } from "../../Store/spinnerSlice.js";
import testimonialService from "../../Services/Testimonial.js";
import Swal from "sweetalert2";

const ManageTestimonials = () => {
    const dispatch = useDispatch();

    const [testimonials, setTestimonials] = useState([]);

    const [currentPage, setCurrentPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [totalQuantity, setTotalQuantity] = useState(0);

    const [logoFile, setLogoFile] = useState(null);
    const [logoPreview, setLogoPreview] = useState("");

    const [search, setSearch] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [editingTestimonial, setEditingTestimonial] = useState(null);
    const [formData, setFormData] = useState({
        title: "",
        message: "",
        image: ""
    });


    const openEditModal = (testimonial) => {
        setEditingTestimonial(testimonial);

        setFormData({
            title: "",
            message: "",
            image: "",
            ...testimonial,
        });

        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setEditingTestimonial(null);
        setFormData({
            title: "",
            message: "",
            image: "",
        });
        setLogoFile(null);
        setLogoPreview("");
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleApprove = async (testimonial) => {

        dispatch(showSpinner());

        try {
            console.log("testimonial.status", testimonial.status);

            const result = await testimonialService.updateTestimonial(
                testimonial._id,
                { status: !testimonial.status }
            );

            await loadTestimonials();

            closeModal();

            console.log("asdaf", result?.testimonial?.status);

            if (result?.testimonial?.status) {
                Swal.fire({
                    icon: "success",
                    title: "Approved",
                    text: "Tetimonial has been approved.",
                });
            } else {
                Swal.fire({
                    icon: "success",
                    title: "Unapproved",
                    text: "Tetimonial has been unapproved.",
                });
            }


        } catch (error) {
            console.error("Testimonial Submission Error:", error);

            Swal.fire({
                icon: "error",
                title: "Unable to Save Testimonial",
                text: error.message || "Something went wrong. Please try again.",
            });

        } finally {
            dispatch(hideSpinner());
        }
    };

    const handleDelete = async (testimonial) => {
        const confirmation = await Swal.fire({
            icon: "warning",
            title: "Delete Testimonial?",
            text: `Are you sure you want to delete ${testimonial.name}? This action cannot be undone.`,
            showCancelButton: true,
            confirmButtonText: "Yes, Delete",
            cancelButtonText: "Cancel",
            confirmButtonColor: "#B44A42",
            cancelButtonColor: "#183F34",
            reverseButtons: true,
        });

        if (!confirmation.isConfirmed) return;

        dispatch(showSpinner());

        try {
            await testimonialService.deleteTestimonial(testimonial._id);

            await loadTestimonials();

            Swal.fire({
                icon: "success",
                title: "Testimonial Deleted",
                text: `${testimonial.name} has been deleted successfully.`,
            });

        } catch (error) {
            console.error("Delete Testimonial Error:", error);

            Swal.fire({
                icon: "error",
                title: "Unable to Delete Testimonial",
                text: error.message,
            });

        } finally {
            dispatch(hideSpinner());
        }
    };

    const columns = [
        {
            key: "title",
            name: "Title",
            style: { width: '70%' },
        },
    ];

    const actions = [
        {
            name: "Status",
            className: "store-edit-btn",
            variant: "outline-primary",
            handler: (testimonial) => handleApprove(testimonial),
            style: { width: '10%' },
        },
        {
            name: "Edit",
            variant: "outline-success",
            className: "store-edit-btn",
            handler: (testimonial) => openEditModal(testimonial),
            style: { width: '10%' },
        },
        {
            name: "Delete",
            variant: "outline-danger",
            className: "store-delete-btn",
            handler: (testimonial) => handleDelete(testimonial),
            style: { width: '10%' },
        },
    ];

    const loadTestimonials = async () => {
        dispatch(showSpinner());

        try {
            const result = await testimonialService.getTestimonials(
                limit === "all" ? undefined : currentPage,
                limit === "all" ? undefined : limit,
                search,
                "all"
            );

            setTestimonials(result.testimonials || []);

            setTotalQuantity(
                result.miscellaneous?.totalTestimonials || 0
            );

        } catch (error) {
            console.error("Error fetching testimonials:", error);

            Swal.fire({
                icon: "error",
                title: "Unable to Load Testimonials",
                text: error.message,
            });

        } finally {
            dispatch(hideSpinner());
        }
    };

    useEffect(() => {
        loadTestimonials()
    }, [showModal])

    return (
        <div className="manage-stores-page">

            {/* Page Header */}
            <div className="manage-stores-header">
                <div>
                    <p className="manage-stores-eyebrow">CONTENT MANAGEMENT</p>
                    <h1>Manage Testimonials</h1>
                    <p className="manage-stores-subtitle">
                        Add, update and manage Testimonials listed on your website.
                    </p>
                </div>
            </div>

            {/* Store Count */}
            <div className="store-count-card">
                <div className="store-count-icon">
                    <Store size={21} />
                </div>

                <div>
                    <h2>{testimonials.length}</h2>
                    <p>Total Testimonials</p>
                </div>
            </div>

            {/* Store Listing */}
            <section className="stores-list-section">

                <div className="stores-list-heading">
                    <div>
                        <h2>All Testimonials</h2>
                        <p>Manage your testimonial directory</p>
                    </div>

                    <span className="stores-result-count">
                        {totalQuantity} testimonials
                    </span>
                </div>

                <Table
                    columns={columns}
                    data={testimonials}
                    actions={actions}
                    totalQuantity={totalQuantity}
                    limit={limit}
                    setLimit={setLimit}
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                    pagination={true}
                />

            </section>

            {/* Add / Edit Modal */}
            {showModal && (
                <div className="store-modal-overlay">
                    <div className="store-modal">

                        <div className="store-modal-header">
                            <div>
                                <h2>
                                    Testimonial
                                </h2>
                                <p>
                                    Testimonial details below.
                                </p>
                            </div>

                            <button
                                className="store-modal-close"
                                onClick={closeModal}
                                type="button"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form>
                            <div className="store-form-grid">

                                <div className="store-form-group">
                                    <label>Title *</label>
                                    <input
                                        name="name"
                                        value={formData.title}
                                        onChange={handleChange}
                                    />
                                </div>


                                <div className="store-form-group">
                                    <label>Status</label>
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                    >
                                        <option value={true}>Active</option>
                                        <option value={false}>Inactive</option>
                                    </select>
                                </div>

                                <div className="store-form-group full-width">
                                    <label>Description</label>
                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        placeholder="Write a short store description..."
                                        rows="3"
                                    />
                                </div>

                                <div className="store-form-group full-width">
                                    <label>Image</label>

                                    <div className="store-logo-upload">
                                        <div className="store-logo-preview">
                                            {formData.image != "" ? (
                                                <img src={formData.image} alt="Image Preview" />
                                            ) : (
                                                <div className="store-logo-placeholder">
                                                    <span>No Logo</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="store-modal-actions">
                                <button
                                    type="button"
                                    className="store-save-btn"
                                    onClick={e => handleApprove(editingTestimonial._id)}
                                >
                                    Approve
                                </button>
                                <button
                                    type="button"
                                    className="store-cancel-btn"
                                    onClick={closeModal}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>

                    </div>
                </div>
            )}

        </div>
    );
};

export default ManageTestimonials;
