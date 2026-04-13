import { useState, useMemo, memo, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star, CheckCircle2, ChevronDown } from "lucide-react";
import emailjs from "@emailjs/browser";

interface Review {
  name: string;
  location: string;
  date: string;
  text: string;
  rating: number;
}

const ReviewCard = memo(({ review }: { review: Review }) => (
  <Card className="bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all animate-in fade-in slide-in-from-bottom-4 duration-500 relative overflow-hidden mt-6 min-h-[320px]">
    <CardContent className="pt-8 pb-8 px-8">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 font-bold text-lg">
          {review.name.charAt(0)}
        </div>
        <div>
          <h4 className="font-heading font-bold text-lg leading-none uppercase tracking-tight">{review.name}</h4>
          <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">{review.location} • {review.date}</p>
        </div>
      </div>
      <div className="flex gap-1 text-[#FFD700] mb-4">
        {[1, 2, 3, 4, 5].map((_, i) => (
          <Star key={i} className="fill-current w-4 h-4" />
        ))}
      </div>
      <p className="text-base text-slate-600 mb-6 leading-relaxed line-clamp-6 italic font-light">"{review.text}"</p>
      <div className="flex items-center gap-2 text-[10px] font-bold text-green-600 uppercase tracking-widest border-t border-slate-50 pt-4">
        <CheckCircle2 className="w-3 h-3" /> Verified Project
      </div>
    </CardContent>
  </Card>
));
ReviewCard.displayName = "ReviewCard";

const googleReviewLink = "https://maps.app.goo.gl/ijdL6pvgqkefLmjF7";

function GoogleLogoIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 shrink-0 md:h-[18px] md:w-[18px]" fill="none">
      <path d="M21.805 10.023H12v3.98h5.596c-.243 1.279-.977 2.363-2.08 3.08v2.565h3.368c1.969-1.813 3.105-4.48 3.105-7.625 0-.73-.066-1.433-.184-2z" fill="#4285F4" />
      <path d="M12 22c2.808 0 5.16-.93 6.88-2.52l-3.368-2.565c-.93.63-2.12 1.004-3.512 1.004-2.695 0-4.98-1.82-5.8-4.265H2.723v2.67A10 10 0 0 0 12 22z" fill="#34A853" />
      <path d="M6.2 13.654A6 6 0 0 1 5.88 12c0-.574.1-1.13.278-1.654V7.676H2.723A10 10 0 0 0 2 12c0 1.61.385 3.133 1.06 4.476l3.14-2.822z" fill="#FBBC05" />
      <path d="M12 5.02c1.528 0 2.9.53 3.98 1.57l2.98-2.98C17.155 1.948 14.808 1 12 1A9.996 9.996 0 0 0 2.723 7.676l3.477 2.67C7.015 6.84 9.305 5.02 12 5.02z" fill="#EA4335" />
    </svg>
  );
}

export default function ReviewsSection() {
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [reviewForm, setReviewForm] = useState({ name: "", rating: "5", message: "" });
  const [reviews, setReviews] = useState<Review[]>([]);
  const reviewFormRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    let mounted = true;
    import("@/data/reviews.json").then((module) => {
      if (mounted) setReviews(module.default as Review[]);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const displayedReviews = useMemo(() => {
    return showAllReviews ? reviews : reviews.slice(0, 3);
  }, [showAllReviews, reviews]);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await emailjs.send("service_kf7zabu", "template_lb4nmli", {
        from_name: reviewForm.name,
        message: reviewForm.message,
        rating: reviewForm.rating,
      });
      setReviewSubmitted(true);
      setReviewForm({ name: "", rating: "5", message: "" });
      if (reviewFormRef.current) reviewFormRef.current.reset();
      setTimeout(() => setReviewSubmitted(false), 5000);
    } catch (error) {
      console.error("Review submission failed:", error);
    }
  };

  return (
    <section id="reviews" className="py-20 md:py-32 bg-white relative">
      <a href={googleReviewLink} target="_blank" rel="noreferrer" aria-label="Google Reviews" className="fixed bottom-5 left-5 z-50 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-xl shadow-slate-900/15 backdrop-blur-md transition-all hover:scale-[1.03] hover:brightness-105 active:scale-[0.98] md:bottom-6 md:left-6 md:px-5 md:py-3.5">
        <GoogleLogoIcon />
        <span className="text-[#FFD700] text-sm leading-none">⭐</span>
        <span className="text-sm font-bold tracking-tight whitespace-nowrap">5.0 Google Reviews</span>
      </a>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-slate-900 uppercase tracking-tighter text-center">Customer Reviews</h2>
          <div className="flex justify-center gap-1 text-[#FFD700] mb-2">
            {[1, 2, 3, 4, 5].map((_, i) => (
              <Star key={i} className="fill-current w-6 h-6" />
            ))}
          </div>
          <p className="text-muted-foreground text-xl">See what our customers say about our fencing services.</p>
        </div>

        <div className="max-w-2xl mx-auto mb-20 bg-slate-50 p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-2xl font-heading font-bold mb-6 uppercase text-slate-900 tracking-tight">Leave a Review</h3>
          {reviewSubmitted ? (
            <div className="text-center py-8 animate-in fade-in zoom-in duration-500">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-green-600" />
              </div>
              <p className="text-slate-900 font-bold text-xl mb-2">Review Received!</p>
              <p className="text-slate-600 mb-6">Thank you for your feedback. We will review and post it to the website soon.</p>
              <Button
                onClick={() => setReviewSubmitted(false)}
                variant="outline"
                className="font-bold uppercase tracking-wider"
              >
                Write Another
              </Button>
            </div>
          ) : (
            <form ref={reviewFormRef} onSubmit={handleReviewSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Enter your name"
                    value={reviewForm.name}
                    onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                    className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all bg-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Rating</label>
                  <select
                    name="rating"
                    value={reviewForm.rating}
                    onChange={(e) => setReviewForm({ ...reviewForm, rating: e.target.value })}
                    className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none bg-white cursor-pointer appearance-none"
                  >
                    <option value="5">5 Stars (Excellent)</option>
                    <option value="4">4 Stars (Great)</option>
                    <option value="3">3 Stars (Good)</option>
                    <option value="2">2 Stars (Fair)</option>
                    <option value="1">1 Star (Poor)</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Your Message</label>
                <textarea
                  name="details"
                  required
                  placeholder="Share your experience with us..."
                  value={reviewForm.message}
                  onChange={(e) => setReviewForm({ ...reviewForm, message: e.target.value })}
                  className="w-full h-32 px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none resize-none transition-all bg-white"
                />
              </div>
              <Button type="submit" className="w-full h-14 bg-slate-950 text-white hover:bg-primary font-bold uppercase tracking-widest transition-all shadow-lg">
                Submit Review
              </Button>
              <p className="text-[10px] text-center text-slate-400 uppercase tracking-widest mt-4 italic">Reviews are moderated before appearing on the site</p>
            </form>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto transition-all duration-500">
          {displayedReviews.map((review, index) => (
            <ReviewCard key={index} review={review} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button
            variant="outline"
            size="lg"
            onClick={() => setShowAllReviews(!showAllReviews)}
            className="group font-bold uppercase tracking-wider h-14 px-10 border-slate-200 hover:bg-slate-50 transition-all"
          >
            {showAllReviews ? "Show Less" : "See More Reviews"}
            <ChevronDown className={`ml-2 h-5 w-5 transition-transform duration-300 ${showAllReviews ? "rotate-180" : ""}`} />
          </Button>
        </div>
      </div>
    </section>
  );
}
