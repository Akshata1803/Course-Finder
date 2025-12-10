import { Star, Users } from 'lucide-react';

const CourseCard = ({ course }) => {
    const priceINR = Math.round(course.priceUSD * 84);

    return (
        <div className="group relative bg-white rounded-2xl overflow-hidden border border-brand-gray shadow-sm hover:shadow-neon transition-all duration-300 hover:-translate-y-1">
            <div className="aspect-video relative overflow-hidden">
                <div className="absolute inset-0 bg-brand-dark/0 group-hover:bg-brand-accent/10 transition-colors z-10"></div>
                <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3 z-20">
                    <span className="bg-white/90 backdrop-blur text-brand-accent text-xs font-bold px-3 py-1 rounded-full border border-brand-accent/30 shadow-sm">
                        {course.category}
                    </span>
                </div>
            </div>

            <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-brand-text group-hover:text-brand-accent transition-colors line-clamp-1">{course.title}</h3>
                <p className="text-brand-muted text-sm mb-4 line-clamp-2">{course.description}</p>

                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-sm text-brand-muted font-medium">
                        <div className="w-8 h-8 rounded-full bg-brand-dark/10 flex items-center justify-center text-brand-text border border-brand-muted/20">
                            {course.instructor.charAt(0)}
                        </div>
                        <span>{course.instructor}</span>
                    </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-4 text-sm text-brand-muted">
                        <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                            <span>{course.rating}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            <span>{(course.students / 1000).toFixed(1)}k</span>
                        </div>
                    </div>
                    <div className="text-right">
                        <span className="block text-brand-text font-bold text-lg leading-tight">${course.priceUSD}</span>
                        <span className="block text-brand-muted text-xs font-medium">₹{priceINR.toLocaleString('en-IN')}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseCard;
