import Link from "next/link";
import { featuredCourses, allCourses } from "@/data/courses";
import { ArrowRight } from "lucide-react";

const badgeColours: Record<string, string> = {
  Popular:           'bg-yellow-100 text-yellow-800',
  Bestseller:        'bg-green-100 text-green-800',
  'Job-Oriented':    'bg-blue-100 text-blue-800',
  Hot:               'bg-red-100 text-red-700',
  Trending:          'bg-orange-100 text-orange-700',
  'High Demand':     'bg-purple-100 text-purple-700',
  'Job Guarantee':   'bg-emerald-100 text-emerald-700',
  'Most Popular':    'bg-yellow-100 text-yellow-800',
  New:               'bg-rose-100 text-rose-700',
  Certification:     'bg-cyan-100 text-cyan-700',
  'High Salary':     'bg-amber-100 text-amber-800',
  'Job Ready':       'bg-teal-100 text-teal-700',
};

const CATEGORY_TABS = [
  { label: 'All Courses',        href: '/courses' },
  { label: 'Basic Computer',     href: '/courses?category=basic' },
  { label: 'Excel & MIS',        href: '/courses?category=excel' },
  { label: 'Web Development',    href: '/courses?category=web' },
  { label: 'AI & Data Science',  href: '/courses?category=ai' },
  { label: 'Finance',            href: '/courses?category=finance' },
  { label: 'Digital Marketing',  href: '/courses?category=digital-marketing' },
  { label: 'Tally & Accounting', href: '/courses?category=tally' },
  { label: 'Graphic Design',     href: '/courses?category=design' },
  { label: 'Skill Development',  href: '/courses?category=skill' },
];

export default function CoursesSection() {
  const courses = featuredCourses ?? allCourses?.slice(0, 6) ?? [];

  return (
    <section className="section bg-gray-50" id="courses">
      <div className="container-custom">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="section-subtitle">Our Programs</div>
          <h2 className="section-title">
            Explore Our <span className="text-primary-700">Courses</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-sm leading-relaxed">
            Job-oriented IT and skill development courses with hands-on training,
            expert faculty, and placement support.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORY_TABS.map(tab => (
            <Link
              key={tab.href}
              href={tab.href}
              className="px-4 py-1.5 rounded-full border border-gray-200 text-sm text-gray-600
                         hover:border-primary-700 hover:text-primary-700 hover:bg-primary-50
                         transition-all duration-150"
            >
              {tab.label}
            </Link>
          ))}
        </div>

        {/* Course cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {courses.map(course => {
            const discount = course.originalPrice
              ? Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)
              : 0;

            return (
              <article
                key={course.id}
                className="bg-white rounded-2xl border border-gray-100 shadow-card
                           hover:shadow-card-lg hover:-translate-y-0.5 transition-all duration-200
                           flex flex-col overflow-hidden"
              >
                {/* Top accent bar */}
                <div className="h-1.5 bg-gradient-to-r from-primary-900 to-primary-600" />

                <div className="p-5 flex flex-col flex-1">
                  {/* Badges row */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex flex-wrap gap-1.5">
                      {course.badge && (
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${badgeColours[course.badge] ?? 'bg-gray-100 text-gray-700'}`}>
                          {course.badge}
                        </span>
                      )}
                      {course.duration && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium">
                          {course.duration}
                        </span>
                      )}
                      {course.level && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium capitalize">
                          {course.level}
                        </span>
                      )}
                    </div>
                    {course.icon && (
                      <span className="text-2xl" aria-hidden="true">{course.icon}</span>
                    )}
                  </div>

                  <h3 className="font-bold text-gray-900 text-base leading-snug mb-2">
                    {course.title}
                  </h3>

                  <p className="text-gray-500 text-sm leading-relaxed mb-3 flex-1 line-clamp-2">
                    {course.description}
                  </p>

                  {course.eligibility && (
                    <p className="text-xs text-gray-400 mb-3">
                      <span className="font-medium text-gray-500">Eligibility: </span>
                      {course.eligibility}
                    </p>
                  )}

                  {course.careers && course.careers.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {course.careers.slice(0, 2).map((c: string) => (
                        <span key={c} className="text-xs text-primary-700 bg-primary-50 border border-primary-100 px-2 py-0.5 rounded-full">
                          {c}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Price */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-extrabold text-primary-900">
                        ₹{course.price?.toLocaleString('en-IN') ?? '—'}
                      </span>
                      {course.originalPrice && course.originalPrice > course.price && (
                        <span className="text-sm text-gray-400 line-through">
                          ₹{course.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                    {discount > 0 && (
                      <span className="text-xs font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded-full">
                        {discount}% OFF
                      </span>
                    )}
                  </div>

                  <Link
                    href={`/courses/${course.slug}`}
                    className="block w-full text-center bg-primary-900 hover:bg-primary-800
                               text-white font-semibold py-2.5 rounded-xl text-sm
                               transition-colors duration-200"
                  >
                    View Details
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* View all */}
        <div className="text-center">
          <Link
            href="/courses"
            className="btn-primary px-8 py-3 shadow-gold"
          >
            View All {allCourses?.length ?? ''}+ Courses
            <ArrowRight size={16} />
          </Link>
        </div>

      </div>
    </section>
  );
}
