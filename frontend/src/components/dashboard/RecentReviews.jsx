import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Eye, Download, Trash2, FileCode2 } from "lucide-react";
import { Button } from "../ui/button";
import api from "../../api/axios";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "../ui/dialog";

const RecentReviews = () => {
    const [reviews, setReviews] = useState([]);
    const [selectedReview, setSelectedReview] = useState(null);

    useEffect(() => {
        fetchReviews();
    }, []);

    const fetchReviews = async () => {
        try {
            const { data } = await api.get("/api/reviews", {
                withCredentials: true,
            });

            setReviews(data);
        } catch (err) {
            console.error(err);
        }
    };
    const deleteReview = async (id) => {
        try {
            await api.delete(`/api/reviews/${id}`);

            setReviews((prev) =>
                prev.filter((review) => review._id !== id)
            );
        } catch (err) {
            console.error(err);
        }
    };
    const downloadReview = (review) => {

        const file = `
Title: ${review.title}

Language: ${review.language}

Date: ${new Date(review.createdAt).toLocaleString()}

==============================

Original Code

${review.originalCode}

==============================

AI Review

${review.aiReview}
`;

        const blob = new Blob([file], {
            type: "text/plain",
        });

        const url = window.URL.createObjectURL(blob);

        const a = document.createElement("a");

        a.href = url;

        a.download = `${review.title}.txt`;

        a.click();

        window.URL.revokeObjectURL(url);
    };

    return (
        <section>
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold text-white">
                    Recent Reviews
                </h2>

                <p className="text-zinc-400">
                    {reviews.length} Reviews
                </p>
            </div>

            <div className="space-y-5">
                {reviews.map((review, index) => (
                    <motion.div
                        key={review._id}
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.15 }}
                        whileHover={{ scale: 1.01 }}
                        className="rounded-2xl border border-zinc-800 bg-[#111827] p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
                    >
                        <div className="flex items-center gap-4">
                            <div className="p-4 rounded-xl bg-cyan-500/20 text-cyan-400">
                                <FileCode2 size={30} />
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold text-white">
                                    {review.title}
                                </h3>

                                <p className="text-zinc-400">
                                    {review.language}
                                </p>

                                <p className="text-sm text-zinc-500 mt-1">
                                    {new Date(review.createdAt).toLocaleDateString()} •{" "}
                                    {new Date(review.createdAt).toLocaleTimeString()}
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <Button
                                variant="ghost"
                                onClick={() => setSelectedReview(review)}
                            >
                                <Eye className="mr-2 h-4 w-4" />
                                View
                            </Button>

                            <Button
                                variant="ghost"
                                onClick={() => downloadReview(review)}
                            >
                                <Download className="mr-2 h-4 w-4" />
                                Download
                            </Button>

                            <Button
                                variant="destructive"
                                onClick={() => deleteReview(review._id)}
                            >
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete
                            </Button>
                        </div>
                    </motion.div>
                ))}
            </div>
            <Dialog
                open={!!selectedReview}
                onOpenChange={() => setSelectedReview(null)}
            >
                <DialogContent className="max-w-5xl bg-[#0f172a] text-white">

                    <DialogHeader>

                        <DialogTitle>
                            {selectedReview?.title}
                        </DialogTitle>

                    </DialogHeader>

                    <pre className="max-h-[70vh] overflow-auto whitespace-pre-wrap text-sm">
                        {selectedReview?.aiReview}
                    </pre>

                </DialogContent>
            </Dialog>
        </section>
    );
};

export default RecentReviews;