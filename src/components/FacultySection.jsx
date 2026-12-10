import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import {
  ArrowRight,
  Award,
  Building2,
  Calculator,
  Code2,
  GraduationCap,
  Mail,
  Phone,
  Search,
  X,
} from 'lucide-react';

const DEPARTMENTS = [
  {
    id: 'computer-science',
    name: 'Department of Computer Science',
    shortName: 'Computer Science',
    mobileName: 'Comp. Sci.',
    programme: 'B.Sc. Computer Science (Specialization in Machine Learning)',
    icon: Code2,
    head: {
      name: 'Athira R S',
      role: 'Head of the Department',
      photo: '/images/athira.jfif',
      isPrincipal: false,
    },
    members: [
      {
        name: 'Muhammed Roshan A',
        role: 'Assistant Professor',
        photo: '/images/roshan.png',
      },
      {
        name: 'Remya S Das',
        role: 'Assistant Professor',
        photo: '/images/remya.jfif',
      },
      {
        name: 'Rakhi Gopan R',
        role: 'Assistant Professor',
        photo: '/images/rakhi.jfif',
      },
      {
        name: 'Lekshmi P',
        role: 'Lab Instructor',
        photo: '/images/lekshmi.jfif',
      },
    ],
  },
  {
    id: 'commerce',
    name: 'Department of Commerce',
    shortName: 'Commerce',
    mobileName: 'Commerce',
    programme: 'B.Com. Finance with Minor in Computer Science',
    icon: Calculator,
    head: {
      name: 'Chandralekha K S',
      role: 'Principal & Head of the Department',
      photo: '/images/principal.png',
      isPrincipal: true,
    },
    members: [
      {
        name: 'Reeja Vijayan',
        role: 'Assistant Professor',
        photo: '/images/reeja.jfif',
      },
      {
        name: 'Shani Raj D',
        role: 'Assistant Professor',
        photo: '/images/shani.png',
      },
      {
        name: 'Sujitha I S',
        role: 'Assistant Professor',
        photo: '/images/sujitha.png',
      },
    ],
  },
];

const TOTAL_FACULTY = DEPARTMENTS.reduce((sum, dept) => sum + 1 + dept.members.length, 0);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const DepartmentHeadCard = ({ head, departmentName, programme }) => {
  const mailSubject = encodeURIComponent(`Academic Inquiry - ${head.name} (${departmentName})`);

  return (
    <article
      className={`faculty-item relative rounded-2xl border overflow-hidden transition-all duration-200 ${
        head.isPrincipal
          ? 'border-blue-900/25 bg-gradient-to-r from-blue-950/[0.04] via-white to-white shadow-sm'
          : 'border-slate-200 bg-white shadow-xs'
      } border-l-4 ${head.isPrincipal ? 'border-l-blue-950' : 'border-l-blue-800'}`}
    >
      <div className="p-4 sm:p-6 md:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5">
        <div className="flex items-center gap-3.5 sm:gap-6 min-w-0">
          <div className="w-[76px] h-[76px] sm:w-24 sm:h-24 rounded-xl overflow-hidden border border-slate-200 bg-white ring-2 ring-slate-100 shrink-0">
            <img
              src={head.photo}
              alt={`${head.name}, ${head.role}`}
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="min-w-0 space-y-1 sm:space-y-1.5">
            <span
              className={`inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md leading-tight ${
                head.isPrincipal
                  ? 'bg-blue-950 text-white'
                  : 'bg-blue-50 text-blue-900 border border-blue-200'
              }`}
            >
              {head.isPrincipal && <Award size={12} className="shrink-0" />}
              <span>{head.role}</span>
            </span>

            <h3 className="text-lg sm:text-2xl font-bold text-slate-900 tracking-tight leading-snug">
              {head.name}
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              <span className="font-medium text-slate-700 block sm:inline">{departmentName}</span>
              <span className="hidden sm:inline text-slate-300 mx-2">•</span>
              <span className="text-slate-500 block sm:inline mt-0.5 sm:mt-0">{programme}</span>
            </p>
          </div>
        </div>

        <a
          href={`mailto:uittholicode@gmail.com?subject=${mailSubject}`}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl border border-slate-200 bg-white hover:border-blue-950 hover:bg-blue-950 hover:text-white active:bg-blue-950 active:text-white text-slate-800 text-xs font-semibold uppercase tracking-wider transition-colors shrink-0"
          title={`Email office regarding ${head.name}`}
        >
          <Mail size={14} />
          <span>Contact Office</span>
        </a>
      </div>
    </article>
  );
};

const FacultyMemberCard = ({ member, departmentName }) => {
  const mailSubject = encodeURIComponent(`Academic Inquiry - ${member.name} (${departmentName})`);

  return (
    <article className="faculty-item group bg-white rounded-xl border border-slate-200/90 hover:border-blue-300/80 shadow-xs hover:shadow-md transition-all duration-200 p-4 sm:p-5 flex items-start gap-3.5 sm:gap-4 h-full">
      <div className="w-[72px] h-[72px] sm:w-20 sm:h-20 rounded-xl overflow-hidden border border-slate-200 bg-white shrink-0">
        <img
          src={member.photo}
          alt={`${member.name}, ${member.role}`}
          loading="lazy"
          className="w-full h-full object-cover object-top"
        />
      </div>

      <div className="flex-1 min-w-0 flex flex-col justify-between h-full">
        <div>
          <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-0.5 sm:mb-1">
            {member.role}
          </p>
          <h4 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight leading-snug group-hover:text-blue-900 transition-colors">
            {member.name}
          </h4>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 flex items-center gap-1.5 min-w-0">
            <Building2 size={13} className="text-slate-400 shrink-0" />
            <span className="truncate">{departmentName}</span>
          </p>
        </div>

        <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
          <span className="text-slate-400 font-medium truncate">UIT Tholicode</span>
          <a
            href={`mailto:uittholicode@gmail.com?subject=${mailSubject}`}
            className="inline-flex items-center gap-1.5 font-semibold text-blue-900 hover:text-blue-700 py-1 px-2 -mr-2 rounded-lg active:bg-blue-50 transition-colors shrink-0"
            title={`Email office regarding ${member.name}`}
          >
            <Mail size={13} />
            <span>Contact</span>
          </a>
        </div>
      </div>
    </article>
  );
};

const FacultySection = () => {
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const heroRef = useRef(null);
  const directoryRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-animate', {
        y: 16,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const filteredDepartments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return DEPARTMENTS.filter(
      (dept) => selectedDepartment === 'all' || dept.id === selectedDepartment
    )
      .map((dept) => {
        if (!query) {
          return { ...dept, showHead: true, filteredMembers: dept.members };
        }

        const deptMatches = dept.name.toLowerCase().includes(query);
        const headMatches =
          deptMatches ||
          dept.head.name.toLowerCase().includes(query) ||
          dept.head.role.toLowerCase().includes(query);

        const filteredMembers = deptMatches
          ? dept.members
          : dept.members.filter(
              (m) =>
                m.name.toLowerCase().includes(query) || m.role.toLowerCase().includes(query)
            );

        return {
          ...dept,
          showHead: headMatches,
          filteredMembers,
        };
      })
      .filter((dept) => dept.showHead || dept.filteredMembers.length > 0);
  }, [selectedDepartment, searchQuery]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.faculty-item',
        { y: 10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.28,
          stagger: 0.03,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }, directoryRef);

    return () => ctx.revert();
  }, [selectedDepartment, searchQuery]);

  return (
    <>
      {/* Institutional Hero */}
      <section
        ref={heroRef}
        className="relative bg-gradient-to-r from-blue-950 to-indigo-950 text-white overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />

        <div className="relative z-10 max-w-screen-xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20 py-12 sm:py-16 md:py-24">
          <div className="max-w-3xl">
            <p className="hero-animate text-[11px] sm:text-sm font-semibold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-blue-200 mb-2.5 sm:mb-3">
              University of Kerala · Nedumangad Regional Centre
            </p>
            <h1 className="hero-animate text-3xl sm:text-4xl md:text-5xl font-bold font-serif tracking-tight leading-tight">
              Faculty &amp; Academic Leadership
            </h1>
            <p className="hero-animate text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed mt-3 sm:mt-4">
              Meet the principal, department heads, assistant professors, and technical instructors
              guiding undergraduate education at University Institute of Technology (UIT), Tholicode.
            </p>
          </div>

          <div className="hero-animate mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-white/15 grid grid-cols-3 gap-4 sm:gap-6 max-w-lg">
            <div>
              <p className="text-xl sm:text-2xl font-bold text-white tabular-nums">
                {DEPARTMENTS.length}
              </p>
              <p className="text-[11px] sm:text-xs uppercase tracking-wider text-blue-200 mt-0.5">
                Departments
              </p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-bold text-white tabular-nums">
                {TOTAL_FACULTY}
              </p>
              <p className="text-[11px] sm:text-xs uppercase tracking-wider text-blue-200 mt-0.5">
                Faculty &amp; Staff
              </p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-bold text-white">FYUGP</p>
              <p className="text-[11px] sm:text-xs uppercase tracking-wider text-blue-200 mt-0.5">
                NEP 2020
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Faculty Directory */}
      <section
        ref={directoryRef}
        className="bg-slate-50 px-4 sm:px-6 md:px-12 lg:px-20 py-10 sm:py-14 md:py-16"
      >
        <div className="max-w-screen-xl mx-auto">
          {/* Controls: Department Tabs + Search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 sm:gap-4 pb-6 sm:pb-8 mb-8 sm:mb-12 border-b border-slate-200">
            <div
              role="tablist"
              aria-label="Filter faculty by department"
              className="grid grid-cols-3 sm:inline-flex gap-1.5 w-full sm:w-auto bg-white p-1.5 rounded-xl border border-slate-200 shadow-xs"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedDepartment === 'all'}
                onClick={() => setSelectedDepartment('all')}
                className={`px-2 sm:px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer text-center whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 ${
                  selectedDepartment === 'all'
                    ? 'bg-blue-950 text-white'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <span className="sm:hidden">All ({TOTAL_FACULTY})</span>
                <span className="hidden sm:inline">All Departments ({TOTAL_FACULTY})</span>
              </button>
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedDepartment === dept.id}
                  onClick={() => setSelectedDepartment(dept.id)}
                  className={`px-2 sm:px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer text-center whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 ${
                    selectedDepartment === dept.id
                      ? 'bg-blue-950 text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <span className="sm:hidden">
                    {dept.mobileName} ({1 + dept.members.length})
                  </span>
                  <span className="hidden sm:inline">
                    {dept.shortName} ({1 + dept.members.length})
                  </span>
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name or role..."
                aria-label="Search faculty by name or role"
                className="w-full pl-10 pr-9 py-2.5 min-h-[42px] text-sm bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 transition"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          {/* Department Groups */}
          {filteredDepartments.length > 0 ? (
            <div className="space-y-12 sm:space-y-16">
              {filteredDepartments.map((department) => {
                const DeptIcon = department.icon;
                const visibleCount =
                  (department.showHead ? 1 : 0) + department.filteredMembers.length;

                return (
                  <div key={department.id} className="space-y-4 sm:space-y-6">
                    {/* Department Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-4 border-b border-slate-200">
                      <div className="flex items-start gap-3 sm:gap-3.5">
                        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-blue-950 text-white flex items-center justify-center shrink-0 mt-0.5">
                          <DeptIcon size={19} />
                        </div>
                        <div className="min-w-0">
                          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 tracking-tight leading-snug">
                            {department.name}
                          </h2>
                          <p className="text-xs sm:text-sm text-slate-600 flex items-start sm:items-center gap-1.5 mt-1 leading-relaxed">
                            <GraduationCap
                              size={15}
                              className="text-blue-800 shrink-0 mt-0.5 sm:mt-0"
                            />
                            <span>{department.programme}</span>
                          </p>
                        </div>
                      </div>

                      <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-600 bg-white border border-slate-200 px-3 py-1.5 rounded-lg self-start md:self-auto shrink-0">
                        {visibleCount} {visibleCount === 1 ? 'Member' : 'Members'}
                      </span>
                    </div>

                    {/* Department Head Spotlight */}
                    {department.showHead && (
                      <DepartmentHeadCard
                        head={department.head}
                        departmentName={department.name}
                        programme={department.programme}
                      />
                    )}

                    {/* Balanced Faculty Grid */}
                    {department.filteredMembers.length > 0 && (
                      <div
                        className={`grid grid-cols-1 gap-4 sm:gap-5 ${
                          department.id === 'commerce'
                            ? 'sm:grid-cols-2 lg:grid-cols-3'
                            : 'md:grid-cols-2'
                        }`}
                      >
                        {department.filteredMembers.map((member) => (
                          <FacultyMemberCard
                            key={member.name}
                            member={member}
                            departmentName={department.name}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 text-center">
              <p className="text-base font-semibold text-slate-800">
                No faculty members matched &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="text-sm text-slate-500 mt-1">
                Try clearing your search or switching to All Departments.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedDepartment('all');
                }}
                className="mt-4 px-4 py-2.5 rounded-lg bg-blue-950 text-white text-sm font-semibold hover:bg-blue-900 transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Institutional Footer Callout */}
          <div className="mt-12 sm:mt-16 bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 sm:gap-6">
            <div>
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-blue-900 mb-1">
                Office of the Principal · UIT Tholicode
              </p>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                Academic Guidance &amp; Departmental Inquiries
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
                Connect with our college office for programme details, FYUGP admissions under the
                University of Kerala, or departmental appointments.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3 w-full lg:w-auto shrink-0">
              <a
                href="tel:04722878944"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-sm font-semibold transition-colors"
              >
                <Phone size={15} />
                <span>0472 2878944</span>
              </a>
              <Link
                to="/academics"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-blue-950 hover:bg-blue-900 text-white text-sm font-semibold transition-colors"
              >
                <span>Explore Programmes</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FacultySection;
