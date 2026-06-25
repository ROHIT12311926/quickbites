import { useState } from "react";
import { Star } from "lucide-react";
import toast from "react-hot-toast";
import { addReviewApi } from "../../api/resources";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../common/UI";

export const ReviewItem = ({ review }) => (
  <div className="border-b py-3 last:border-0">
    <div className="flex items-center gap-2">
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-600">
        {review.user?.name?.[0] || "U"}
      </div>
      <div>
        <p className="text-sm font-semibold text-gray-800">{review.user?.name || "User"}</p>
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={12} fill={i < review.rating ? "#f5a623" : "none"} stroke="#f5a623" />
          ))}
        </div>
      </div>
    </div>
    {review.comment && <p className="mt-2 text-sm text-gray-600">{review.comment}</p>}
  </div>
);

export const AddReviewForm = ({ restaurantId, onAdded }) => {
  const { user } = useAuth();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  if (!user) return <p className="text-sm text-gray-500">Login to leave a review.</p>;

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await addReviewApi({ restaurant: restaurantId, rating, comment });
      toast.success("Review added");
      setComment("");
      onAdded?.(res.data.review);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add review");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="mb-4 rounded-xl bg-gray-50 p-4">
      <div className="mb-2 flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <button type="button" key={i} onClick={() => setRating(i + 1)}>
            <Star size={20} fill={i < rating ? "#f5a623" : "none"} stroke="#f5a623" />
          </button>
        ))}
      </div>
      <textarea
        className="mb-2 w-full rounded-lg border border-gray-300 p-2 text-sm outline-none focus:ring-2 focus:ring-brand-400"
        rows={2}
        placeholder="Share your experience..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      <Button type="submit" loading={loading}>Submit Review</Button>
    </form>
  );
};
