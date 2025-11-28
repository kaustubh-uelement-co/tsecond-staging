"use client";

import React, { useState, useMemo, useEffect } from "react";
import Select from "react-select";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import ReactPaginate from "react-paginate";
import Breadcrumb from "@components/global/Breadcrumb";
import {
  FaArrowRight,
  FaBriefcase,
  FaLocationDot,
  FaUser,
} from "react-icons/fa6";
import { jobsData } from "../../data/jobsData";

export default function Careers() {
  const breadObj = {
    home: "/",
    Careers: "/careers",
  };
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    Location: null,
    Department: null,
    JobType: null,
    WorkType: null,
  });

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const pageFromURL = parseInt(searchParams.get("page")) || 1;
  const [currentPage, setCurrentPage] = useState(pageFromURL - 1);

  useEffect(() => {
    setCurrentPage(pageFromURL - 1);
  }, [pageFromURL]);

  useEffect(() => {
    const storedCountryCode = localStorage.getItem("selectedCountry");

    if (storedCountryCode) {
      let selectedLocation = null;

      if (storedCountryCode === "IN") {
        selectedLocation = LocationOptions.find((opt) => opt.value === "India");
      } else if (storedCountryCode === "US") {
        selectedLocation = LocationOptions.find((opt) => opt.value === "USA");
      } else if (storedCountryCode === "GB") {
        selectedLocation = LocationOptions.find((opt) => opt.value === "UK");
      }

      if (selectedLocation) {
        setFilters((prev) => ({
          ...prev,
          Location: selectedLocation,
        }));
      }
    }
  }, []);

  const itemsPerPage = 8;
  useEffect(() => {
    if (location.state?.page !== undefined) {
      setCurrentPage(location.state.page);
    }
  }, [location.state?.page]);
  console.log("Current Page:", currentPage);

  const LocationOptions = [
    { label: "USA", value: "USA" },
    { label: "India", value: "India" },
    { label: "UK", value: "UK" },
  ];
  const JobTypeOptions = [
    { label: "Full Time", value: "Full Time" },
    { label: "Contract", value: "Contract" },
    { label: "Consulting", value: "Consulting" },
    { label: "Internship", value: "Internship" },
  ];
  const WorkTypeOptions = [
    { label: "office", value: "office" },
    { label: "Hybrid", value: "Hybrid" },
    { label: "Remote", value: "Remote" },
  ];
  const DepartmentOptions = [
    { label: "Sales", value: "Sales" },
    { label: "Marketing", value: "Marketing" },
    { label: "Engineering", value: "Engineering" },
  ];

  useEffect(() => {
    setFilters((prev) => ({ ...prev, Department: null }));
  }, [filters.Location]);

  const filteredJobs = useMemo(() => {
    return jobsData.filter((job) => {
      const matchesSearch = job.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesLocation = filters.Location
        ? job.country === filters.Location.value
        : true;

      const matchesDepartment = filters.Department
        ? job.Department === filters.Department.value
        : true;

      const matchesJobType = filters.JobType
        ? job.jobType === filters.JobType.value
        : true;

      const matchesWorkType = filters.WorkType
        ? job.sitting === filters.WorkType.value
        : true;

      return (
        matchesSearch &&
        matchesLocation &&
        matchesDepartment &&
        matchesJobType &&
        matchesWorkType
      );
    });
  }, [searchTerm, filters, jobsData]);

  const pageCount = Math.ceil(filteredJobs.length / itemsPerPage);
  const handlePageClick = (event) => {
    const newPage = event.selected;
    setCurrentPage(newPage);
    router.push(`/careers?page=${newPage + 1}`, { scroll: false });

    setTimeout(() => {
      const jobSection = document.getElementById("job-section");
      if (jobSection) {
        const yOffset = -80;
        const y =
          jobSection.getBoundingClientRect().top + window.pageYOffset + yOffset;

        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }, 200);
  };

  useEffect(() => {
    setCurrentPage(0);
  }, [filters, searchTerm]);

  const paginatedJobs = filteredJobs.slice(
    currentPage * itemsPerPage,
    currentPage * itemsPerPage + itemsPerPage
  );

  return (
    <>
      <div className=" pt-10 mb-16">
        <Breadcrumb breadObj={breadObj} />
      </div>

      <div className="bg-gray-100  min-h-screen">
        {/* HERO SECTION */}
        <div
          className="relative bg-cover bg-center h-[350px] md:h-[450px] 3xl:h-[550px] flex items-center justify-center text-white"
          style={{
            backgroundColor: "#050816",
            backgroundImage: "url('/dashboarddemo/dashboardnew.svg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="relative text-center px-6 bg-[#d4d4d410] backdrop-blur-lg md:p-20 p-10 rounded-[10px] border border-white/50">
            <h1 className="text-[26px] md:text-[38px] font-poppins-semibold">
              Your Next Career
            </h1>
            <h2 className="text-[26px] md:text-[38px] font-poppins-semibold mb-2 font-bold">
              Where AI Meets Real-World Impact
            </h2>
            <p className="md:w-[70%] w-full mx-auto text-gray-200 text-sm md:text-[20px] font-poppins">
              At Tsecond, you'll work at the intersection of cutting-edge
              technology & global mission-critical challenges.
            </p>
          </div>
        </div>

        {/* ABOUT SECTION */}
        <div className="bg-[#EEE] dark:bg-[var(--background)] dark:text-[var(--foreground)] container-padding section-block-padding">
          <h3 className="title title-content-gap">About Tsecond</h3>
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-stretch">
            {/* Image Section */}
            <div className="flex-1">
              <img
                src="/contact/tsecond-office-1.jpg"
                alt="About"
                className="rounded-md w-full h-full object-cover min-h-[200px] 3xl:h-[240px] xl:h-[330px] 2xl:h-[270px] lg:h-[370px]"
              />
            </div>

            {/* Text Section */}
            <div className="flex-1 flex flex-col justify-center bg-transparent p-2 pl-0 md:p-0">
              <h4 className="text-[18px] md:text-[24px] font-poppins mb-4 lg:mb-10 md:-mt-2 text-justify md:!text-left">
                Empowering organizations to act faster, think smarter, and
                operate anywhere
              </h4>
              <p className="text-[15px] md:text-[19px] lg:text-[23px] leading-snug font-poppins-light text-justify">
                We believe the most powerful decisions happen at the edge—where
                speed, resilience, and intelligence converge. Whether you're
                defending nations, securing infrastructure, or driving
                innovation, Tsecond is your force multiplier at the tactical
                edge.
              </p>
            </div>
          </div>
        </div>

        {/* SEARCH + FILTERS */}
        <div className="section-block-padding bg-white dark:bg-[#555]">
          <div className="container-padding">
            {/* <div className="flex justify-center md:mb-8 mb-4">
            <div className="flex flex-row md:flex-row gap-3">
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <img
                    src="/careers/search.svg"
                    alt=""
                    className="w-5 h-auto hidden md:block"
                  />
                </span>
                <input
                  type="text"
                  placeholder="Search for jobs or Keywords"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="border border-gray-300 rounded-[4px] px-4 md:py-[13px] py-[10px] md:pl-11 md:w-[500px] w-[270px] text-sm placeholder-gray-400 placeholder:md:text-[18px] placeholder:text-[14px] bg-[#EEE] focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button className="hidden md:block gradient-bg-btn !rounded-[4px] md:py-[13px]">
                Search
              </button>
              <button className="md:hidden block gradient-bg-btn !rounded-[4px] !py-[10px]">
                <img
                  src="/careers/searchwhite.svg"
                  alt=""
                  className="w-5 h-auto"
                />
              </button>
            </div>
          </div> */}
            <div className="grid grid-cols-2 gap-3 place-content-center place-items-center md:flex md:justify-center md:items-center">
              <div className="w-40">
                <Select
                  options={LocationOptions}
                  placeholder="Location"
                  value={filters.Location}
                  onChange={(selected) =>
                    setFilters((prev) => ({ ...prev, Location: selected }))
                  }
                  isClearable
                />
              </div>
              <div className="w-40">
                <Select
                  options={DepartmentOptions}
                  placeholder="Department"
                  value={filters.Department}
                  onChange={(selected) =>
                    setFilters((prev) => ({ ...prev, Department: selected }))
                  }
                  isClearable
                  isSearchable={false}
                />
              </div>
              <div className="w-40">
                <Select
                  options={JobTypeOptions}
                  placeholder="Job Type"
                  value={filters.JobType}
                  onChange={(selected) =>
                    setFilters((prev) => ({ ...prev, JobType: selected }))
                  }
                  isClearable
                />
              </div>
              <div className="w-40">
                <Select
                  options={WorkTypeOptions}
                  placeholder="Work Type"
                  value={filters.WorkType}
                  onChange={(selected) =>
                    setFilters((prev) => ({ ...prev, WorkType: selected }))
                  }
                  isClearable
                />
              </div>
            </div>
          </div>
        </div>

        {/* JOBS LIST AREA */}
        <div
          className="bg-[#EEE] dark:bg-[var(--background)] dark:text-[var(--foreground)] section-block-padding"
          id="job-section"
        >
          <div className="container-padding">
            <div className="mb-6">
              <div className="inline-block bg-white dark:bg-[#555] dark:text-[var(--foreground)] rounded-[10px] p-4 w-[220px] text-[14px] md:text-[16px] text-gray-500">
                {filteredJobs.length} JOBS FOUND
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {paginatedJobs.length > 0 ? (
                paginatedJobs.map((job) => (
                  <div
                    key={job.id}
                    className="bg-white dark:bg-[#555] dark:text-[var(--foreground)] hover:scale-102 transition ease-in-out relative p-8 rounded-[10px] shadow-global hover:shadow-md transition-all ease-in-out duration-500 cursor-pointer"
                    onClick={() => {
                      const jobIndex = filteredJobs.indexOf(job);
                      router.push(
                        `/careers/details?id=${jobIndex}&page=${
                          currentPage + 1
                        }`
                      );
                    }}
                  >
                    <div className="inline-block">
                      <h3 className="font-mont-semibold md:text-[20px] text-[16px] text-[#000] dark:text-[var(--foreground)]">
                        {job.title}
                      </h3>
                      {/* Divider line same width as heading */}
                      <div className="h-[1.5px] bg-[#232323] dark:bg-white w-full mb-5 mt-2 rounded-full"></div>
                    </div>

                    {/* Job Info Section */}
                    <div className="flex flex-col gap-4">
                      {/* Location */}
                      <div className="flex items-start gap-3">
                        <FaLocationDot className="md:size-5 size-4 text-gray-700 dark:text-gray-200 mt-[2px]" />
                        <div className="flex flex-wrap items-start text-[16px] w-full">
                          <strong className="text-gray-500 text-[14px] md:text-[16px] lg:text-[18px] dark:text-[var(--foreground)] min-w-[70px] sm:min-w-[90px]">
                            Location
                          </strong>
                          <span className="mx-2">-</span>
                          <span className="font-medium flex-1 pl-2 text-[14px] md:text-[16px] lg:text-[18px]">
                            {job?.location}
                          </span>
                        </div>
                      </div>

                      {/* Job Type */}
                      <div className="flex items-start gap-3 mb-10 md:mb-8">
                        <FaUser className="md:size-5 size-4 text-gray-700 dark:text-gray-200 mt-[2px]" />
                        <div className="flex flex-wrap items-start text-[16px] w-full">
                          <strong className="text-gray-500 text-[14px] md:text-[16px] lg:text-[18px] dark:text-[var(--foreground)] min-w-[70px] sm:min-w-[90px]">
                            Job Type
                          </strong>
                          <span className="mx-2">-</span>
                          <span className="font-medium flex-1 pl-2 text-[14px] md:text-[16px] lg:text-[18px]">
                            {job?.jobType}
                          </span>
                        </div>
                      </div>

                      {/* Experience */}
                      {/* <div className="flex items-start gap-3 mb-10">
                      <FaBriefcase className="md:size-5 size-4 text-gray-700 dark:text-gray-200 mt-[2px]" />
                      <div className="flex flex-wrap items-start text-[16px] w-full">
                        <strong className="text-gray-500 dark:text-[var(--foreground)] text-[14px] md:text-[16px] lg:text-[18px]  min-w-[70px] sm:min-w-[90px]">
                          Experience
                        </strong>
                        <span className="mx-2">-</span>
                        <span className="font-medium flex-1 break-words pl-2 text-[14px] md:text-[16px] lg:text-[18px]">
                          {job?.experience}
                        </span>
                      </div>
                    </div> */}
                    </div>

                    {/* Apply Now Button */}
                    <div className="w-full flex md:justify-end justify-center">
                      <span className="gradient-bg-btn">Apply Now</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center text-gray-500 py-8">
                  No jobs found.
                </div>
              )}
            </div>

            {/* Pagination */}
            {pageCount > 1 && (
              <div className="mt-10 flex justify-center">
                <ReactPaginate
                  breakLabel="..."
                  nextLabel="›"
                  previousLabel="‹"
                  onPageChange={handlePageClick}
                  pageRangeDisplayed={3}
                  pageCount={pageCount}
                  forcePage={currentPage}
                  containerClassName="flex items-center gap-3"
                  pageClassName="flex items-center justify-center"
                  activeClassName="bg-gradient-to-r from-[#6D28D9] to-[#3B82F6] text-white dark:text-black font-medium shadow rounded-full"
                  pageLinkClassName="w-8 h-8 flex items-center justify-center rounded-full hover:text-black border border-transparent hover:bg-gray-300 cursor-pointer transition"
                  previousLinkClassName="w-8 h-8 flex items-center justify-center rounded-full text-gray-700 hover:text-black transition cursor-pointer dark:text-white dark:hover:text-gray-200"
                  nextLinkClassName="w-8 h-8 flex items-center justify-center rounded-full text-gray-700 hover:text-black transition cursor-pointer dark:text-white dark:hover:text-gray-200"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
