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
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h2 className="text-3xl font-semibold tracking-tight text-white">
                        Recent Reviews
                    </h2>

                    <p className="mt-1 text-sm text-zinc-500">
                        All your AI generated reviews are stored here.
                    </p>
                </div>

                <div className="rounded-xl border border-white/5 bg-[#111113] px-4 py-2 text-sm text-zinc-400">
                    {reviews.length} Reviews
                </div>
            </div>

            <div className="space-y-5">
                {reviews.map((review, index) => (
                    <motion.div
                        key={review._id}
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.15 }}
                        whileHover={{ scale: 1.01 }}
                        className="
group
flex
flex-col
gap-6
rounded-3xl
border
border-white/5
bg-[#111113]
p-6
transition-all
duration-300
hover:-translate-y-1
hover:border-zinc-700
hover:shadow-[0_10px_40px_rgba(0,0,0,.35)]
lg:flex-row
lg:items-center
lg:justify-between
"
                    >
                        <div className="flex items-center gap-4">
                            <div
                                className="
  flex
  h-14
  w-14
  items-center
  justify-center
  rounded-2xl
  bg-linear-to-br
  from-violet-600
  via-fuchsia-500
  to-orange-400
  text-white
  shadow-lg
  shadow-fuchsia-500/20
  "
                            >
                                <FileCode2 size={30} />
                            </div>

                            <div>
                                <h3 className="text-lg font-semibold tracking-tight">
                                    {review.title}
                                </h3>

                                <p className="mt-1 inline-flex w-fit rounded-full bg-zinc-800 px-3 py-1 text-xs font-medium text-zinc-300">
                                    {review.language}
                                </p>

                                <p className="text-xs tracking-wide uppercase text-zinc-500">
                                    {new Date(review.createdAt).toLocaleDateString()} •{" "}
                                    {new Date(review.createdAt).toLocaleTimeString()}
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <Button className="h-10 rounded-xl border border-white/5 bg-zinc-900 px-4 text-zinc-300 hover:bg-zinc-800 hover:text-white "

                                onClick={() => setSelectedReview(review)}
                            >
                                <Eye className="mr-2 h-4 w-4" />
                                View
                            </Button>

                            <Button className="h-10 rounded-xl border border-white/5 bg-zinc-900 px-4 text-zinc-300 hover:bg-zinc-800 hover:text-white "

                                onClick={() => downloadReview(review)}
                            >
                                <Download className="mr-2 h-4 w-4" />
                                Download
                            </Button>

                            <Button className="h-10 rounded-xl bg-linear-to-r from-red-600 to-rose-500 text-white hover:opacity-90"
                                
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
                <DialogContent className="max-w-5xl rounded-3xl border border-white/10 bg-[#111113] text-white">

                    <DialogHeader>

                        <DialogTitle>
                            {selectedReview?.title}
                        </DialogTitle>

                    </DialogHeader>

                    <pre className="max-h-[70vh] overflow-auto rounded-2xl border border-white/5 bg-black/30 p-6 text-sm leading-7 text-zinc-300 whitespace-pre-wrap">
                        {selectedReview?.aiReview}
                    </pre>

                </DialogContent>
            </Dialog>
        </section>
    );
};

export default RecentReviews;