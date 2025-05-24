import React, { useEffect, useState } from "react";
import { loadScript, publicUrlFor } from "../../../../../globals/constants";
import JobZImage from "../../../../common/jobz-img";
import CountUp from "react-countup";
import { publicUser } from "../../../../../globals/route-names";
import { NavLink } from "react-router-dom";
import GlobalSearchBar from "../pages/GlobalSearchBar";
import SectionFaqGeneral from "../../sections/faq/section-faq-general";
import SectionFaqJobs from "../../sections/faq/section-faq-jobs";
import SectionFaqPayments from "../../sections/faq/section-faq-payment";
import SectionFaqReturn from "../../sections/faq/section-faq-return";
function Home1Page() {
  const words = ['Brand', 'Company Name', 'Website', 'Certification', 'Licence'];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % words.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    loadScript("js/custom.js");
  }, []);



    return (
        <>
            {/*Banner Start*/}
            <div className="twm-home1-banner-section site-bg-gray bg-cover" style={{ backgroundImage: `url(${publicUrlFor("images/bg2_Final.svg")})` }}>
                <div className="row">
                    {/*Left Section*/}
                    <div className="col-xl-6 col-lg-6 col-md-12">
                        <div className="twm-bnr-left-section">
                            {/* <div className="twm-bnr-title-small">We Have <span className="site-text-primary">208,000+</span> Live Jobs</div> */}
                            <div className="twm-bnr-title-large">It’s Easy to Choose & get a perfect <span className="site-text-primary slide-up" key={index}>{words[index]}</span> for Your buisness</div>
                            <div className="twm-bnr-discription">UniCX is the all-in-one solution for every business professional needs — from start to success.</div>
                            <div className="twm-bnr-search-bar">
                                <form>
                                    <div className="row">
                                        <div className="form-group col-xl-9 col-lg-4 col-md-6">
                                            <div className="twm-inputicon-box" style={{top:'17%',fontSize:'larger'}} >
                                                {/* <input name="username" type="search" required className="form-control"  /> */}
                                                <GlobalSearchBar />
                                            </div>
                                        </div>
                                        {/*Find job btn*/}
                                        <div className="form-group col-xl-3 col-lg-6 col-md-6">
                                            <button type="button" className="site-button">Search</button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                    {/*right Section*/}
                    <div className="col-xl-6 col-lg-6 col-md-12 twm-bnr-right-section">
                        <div className="twm-bnr-right-content">
                            <div className="twm-img-bg-circle-area">
                                <div className="twm-img-bg-circle1 rotate-center"><span /></div>
                                <div className="twm-img-bg-circle2 rotate-center-reverse"><span /></div>
                                <div className="twm-img-bg-circle3"><span /></div>
                            </div>
                            <div className="twm-bnr-right-carousel">
                                <div className="owl-carousel twm-h1-bnr-carousal">
                                    <div className="item">
                                        <div className="slide-img">
                                            <div style={{ overflow: "hidden" }}>

                                            <JobZImage src="images/main-slider/slider1/r-img2.png" alt="#" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="item">
                                        <div className="slide-img">
                                            <div style={{ overflow: "hidden" }}>
                                                <JobZImage src="images/main-slider/slider1/r-img3.png" alt="#" />
                                                </div>
                                        </div>
                                    </div>
                                    <div className="item">
                                        <div className="slide-img">
                                            <div style={{ overflow: "hidden" }}>

                                            <JobZImage src="images/main-slider/slider1/r-img4.png" alt="#" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="item">
                                            <div className="slide-img">
                                            <div style={{ overflow: "hidden" }}>

                                                <JobZImage src="images/main-slider/slider1/r-img5.png" alt="#" />
                                                </div>
                                            </div>
                                    </div>
                                    <div className="item">
                                        <div className="slide-img">
                                            <div style={{ overflow: "hidden" }}>

                                            <JobZImage src="images/main-slider/slider1/r-img6.png" alt="#" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="twm-bnr-blocks-position-wrap">
                                    {/*icon-block-1*/}
                                    <div className="twm-bnr-blocks twm-bnr-blocks-position-1">
                                        <div className="twm-icon">
                                            <JobZImage src="images/main-slider/slider1/icon-1.png" alt="" />
                                        </div>
                                        <div className="twm-content">
                                            <div className="tw-count-number text-clr-sky">
                                                <span className="counter">
                                                    <CountUp end={12} duration={10} />
                                                </span>K+
                                            </div>
                                            <p className="icon-content-info">Companies Jobs</p>
                                        </div>
                                    </div>
                                    {/*icon-block-2*/}
                                    <div className="twm-bnr-blocks twm-bnr-blocks-position-2">
                                        <div className="twm-icon">
                                            <JobZImage src="images/main-slider/slider1/icon-2.png" alt="" />
                                        </div>
                                        <div className="twm-content">
                                            <div className="tw-count-number text-clr-pink">
                                                <span className="counter">
                                                    <CountUp end={98} duration={10} />
                                                </span> +
                                            </div>
                                            <p className="icon-content-info">Job For Countries </p>
                                        </div>
                                    </div>
                                    {/*icon-block-3*/}
                                    <div className="twm-bnr-blocks-3 twm-bnr-blocks-position-3">
                                        <div className="twm-pics">
                                            <span><JobZImage src="images/main-slider/slider1/user/u-1.jpg" alt="" /></span>
                                            <span><JobZImage src="images/main-slider/slider1/user/u-2.jpg" alt="" /></span>
                                            <span><JobZImage src="images/main-slider/slider1/user/u-3.jpg" alt="" /></span>
                                            <span><JobZImage src="images/main-slider/slider1/user/u-4.jpg" alt="" /></span>
                                            <span><JobZImage src="images/main-slider/slider1/user/u-5.jpg" alt="" /></span>
                                            <span><JobZImage src="images/main-slider/slider1/user/u-6.jpg" alt="" /></span>
                                        </div>
                                        <div className="twm-content">
                                            <div className="tw-count-number text-clr-green">
                                                <span className="counter">
                                                    <CountUp end={3} duration={10} />
                                                </span>K+
                                            </div>
                                            <p className="icon-content-info">Jobs Done</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/*Samll Ring Left*/}
                            <div className="twm-small-ring-l slide-top-animation" />
                            <div className="twm-small-ring-2 slide-top-animation" />
                        </div>
                    </div>
                </div>
                <div className="twm-gradient-text">
                    UNICX
                </div>
            </div>
            {/*Banner End*/}
            {/* Jobs Category START */}
            <div className="section-full p-t120 p-b90 site-bg-white job-categories-home-5-wrap twm-bdr-bottom-1">
                <div className="container">
                    {/* title="" START*/}
                    <div className="section-head center wt-small-separator-outer">
                        <div className="wt-small-separator site-text-primary">
                            <div>In-Demand Services</div>
                        </div>
                        <h2 className="wt-title">Valuable services delivered with dedication—at a price you can afford! </h2>
                    </div>
                    {/* title="" END*/}
                </div>
                <div className="section-content twm-jobs-grid-h5-section-outer">
    <div className="twm-jobs-grid-h5-section overlay-wraper" style={{ backgroundImage: `url(${publicUrlFor("images/home-5/cate-bg.jpg")})` }}>
        <div className="overlay-main site-bg-primary opacity-09" />
        <div className="swiper-container category-5-slider">
            <div className="swiper-wrapper">
                {/*1*/}
                <div className="swiper-slide">
                    <div className="job-categories-home-5">
                        <div className="twm-media cat-bg-clr-2">
                            <JobZImage src="images/demand_services_icons/trademark-2.png" alt="" />
                        </div>
                        <div className="twm-content">
                            <NavLink to={publicUser.jobs.DETAIL1}>Trademark Registration</NavLink>
                            <div className="twm-jobs-available">1526 Jobs Available</div>
                        </div>
                    </div>
                </div>
                {/*2*/}
                <div className="swiper-slide">
                    <div className="job-categories-home-5">
                        <div className="twm-media cat-bg-clr-4">
                            <JobZImage src="images/demand_services_icons/Copyright_Registration.png" alt="" />
                        </div>
                        <div className="twm-content">
                            <NavLink to={publicUser.jobs.DETAIL1}>Copyright Registration</NavLink>
                            <div className="twm-jobs-available">1526 Jobs Available</div>
                        </div>
                    </div>
                </div>
                {/*3*/}
                <div className="swiper-slide">
                    <div className="job-categories-home-5">
                        <div className="twm-media cat-bg-clr-2">
                            <JobZImage src="images/demand_services_icons/Company_Registration.png" alt="" />
                        </div>
                        <div className="twm-content">
                            <NavLink to={publicUser.jobs.DETAIL1}>Company Registration</NavLink>
                            <div className="twm-jobs-available">168 Jobs Available</div>
                        </div>
                    </div>
                </div>
                {/*4*/}
                <div className="swiper-slide">
                    <div className="job-categories-home-5">
                        <div className="twm-media cat-bg-clr-1">
                            <JobZImage src="images/demand_services_icons/ngo-2.png" alt="" />
                        </div>
                        <div className="twm-content">
                            <NavLink to={publicUser.jobs.DETAIL1}>Trust/NGO Registration</NavLink>
                            <div className="twm-jobs-available">300 Jobs Available</div>
                        </div>
                    </div>
                </div>
                {/*5*/}
                <div className="swiper-slide">
                    <div className="job-categories-home-5">
                        <div className="twm-media cat-bg-clr-2">
                            <JobZImage src="images/demand_services_icons/GST_reg.png" alt="" />
                        </div>
                        <div className="twm-content">
                            <NavLink to={publicUser.jobs.DETAIL1}>GST <br></br>Registration</NavLink>
                            <div className="twm-jobs-available">125 Jobs Available</div>
                        </div>
                    </div>
                </div>
                {/*6*/}
                <div className="swiper-slide">
                    <div className="job-categories-home-5">
                        <div className="twm-media cat-bg-clr-1">
                            <JobZImage src="images/demand_services_icons/BIS.png" alt="" />
                        </div>
                        <div className="twm-content">
                            <NavLink to={publicUser.jobs.DETAIL1}>BIS <br></br>Registration</NavLink>
                            <div className="twm-jobs-available">450 Jobs Available</div>
                        </div>
                    </div>
                </div>
                {/*7*/}
                <div className="swiper-slide">
                    <div className="job-categories-home-5">
                        <div className="twm-media cat-bg-clr-2">
                            <JobZImage src="images/demand_services_icons/cosmetics.png" alt="" />
                        </div>
                        <div className="twm-content">
                            <NavLink to={publicUser.jobs.DETAIL1}>Cosmetics <br></br> License</NavLink>
                            <div className="twm-jobs-available">95 Jobs Available</div>
                        </div>
                    </div>
                </div>
                {/*8*/}
                <div className="swiper-slide">
                    <div className="job-categories-home-5">
                        <div className="twm-media cat-bg-clr-4">
                            <JobZImage src="images/demand_services_icons/organic.png" alt="" />
                        </div>
                        <div className="twm-content">
                            <NavLink to={publicUser.jobs.DETAIL1}>Organic <br></br>License</NavLink>
                            <div className="twm-jobs-available">35 Jobs Available</div>
                        </div>
                    </div>
                </div>
                {/*9*/}
                <div className="swiper-slide">
                    <div className="job-categories-home-5">
                        <div className="twm-media cat-bg-clr-3">
                            <JobZImage src="images/demand_services_icons/Drug.png" alt="" />
                        </div>
                        <div className="twm-content">
                            <NavLink to={publicUser.jobs.DETAIL1}>Drug <br></br> License</NavLink>
                            <div className="twm-jobs-available">200 Jobs Available</div>
                        </div>
                    </div>
                </div>
                {/*10*/}
                <div className="swiper-slide">
                    <div className="job-categories-home-5">
                        <div className="twm-media cat-bg-clr-2">
                            <JobZImage src="images/demand_services_icons/Website_Design.png" alt="" />
                        </div>
                        <div className="twm-content">
                            <NavLink to={publicUser.jobs.DETAIL1}>Website Design</NavLink>
                            <div className="twm-jobs-available">140 Jobs Available</div>
                        </div>
                    </div>
                </div>
                {/*11*/}
                <div className="swiper-slide">
                    <div className="job-categories-home-5">
                        <div className="twm-media cat-bg-clr-4">
                            <JobZImage src="images/demand_services_icons/logo-design.png" alt="" />
                        </div>
                        <div className="twm-content">
                            <NavLink to={publicUser.jobs.DETAIL1}>Logo Design</NavLink>
                            <div className="twm-jobs-available">80 Jobs Available</div>
                        </div>
                    </div>
                </div>
                {/*12*/}
                <div className="swiper-slide">
                    <div className="job-categories-home-5">
                        <div className="twm-media cat-bg-clr-1">
                            <JobZImage src="images/demand_services_icons/graphic-design.png" alt="" />
                        </div>
                        <div className="twm-content">
                            <NavLink to={publicUser.jobs.DETAIL1}>Graphics Design</NavLink>
                            <div className="twm-jobs-available">160 Jobs Available</div>
                        </div>
                    </div>
                </div>
                {/*13*/}
                <div className="swiper-slide">
                    <div className="job-categories-home-5">
                        <div className="twm-media cat-bg-clr-3">
                            <JobZImage src="images/demand_services_icons/msme.png" alt="" />
                        </div>
                        <div className="twm-content">
                            <NavLink to={publicUser.jobs.DETAIL1}>MSME Registration</NavLink>
                            <div className="twm-jobs-available">1526 Jobs Available</div>
                        </div>
                    </div>
                </div>
                {/*14*/}
                <div className="swiper-slide">
                    <div className="job-categories-home-5">
                        <div className="twm-media cat-bg-clr-2">
                            <JobZImage src="images/demand_services_icons/startup.png" alt="" />
                        </div>
                        <div className="twm-content">
                            <NavLink to={publicUser.jobs.DETAIL1}>Start-up India Registration</NavLink>
                            <div className="twm-jobs-available">1526 Jobs Available</div>
                        </div>
                    </div>
                </div>
                {/*15*/}
                <div className="swiper-slide">
                    <div className="job-categories-home-5">
                        <div className="twm-media cat-bg-clr-4">
                            <JobZImage src="images/demand_services_icons/Import.png" alt="" />
                        </div>
                        <div className="twm-content">
                            <NavLink to={publicUser.jobs.DETAIL1}>Import/Export Registration</NavLink>
                            <div className="twm-jobs-available">168 Jobs Available</div>
                        </div>
                    </div>
                </div>
                {/*16*/}
                <div className="swiper-slide">
                    <div className="job-categories-home-5">
                        <div className="twm-media cat-bg-clr-1">
                            <JobZImage src="images/demand_services_icons/FASSI.png" alt="" />
                        </div>
                        <div className="twm-content">
                            <NavLink to={publicUser.jobs.DETAIL1}>FSSAI Registration</NavLink>
                            <div className="twm-jobs-available">300 Jobs Available</div>
                        </div>
                    </div>
                </div>
                {/*17*/}
                <div className="swiper-slide">
                    <div className="job-categories-home-5">
                        <div className="twm-media cat-bg-clr-3">
                            <JobZImage src="images/demand_services_icons/GST_Filling.png" alt="" />
                        </div>
                        <div className="twm-content">
                            <NavLink to={publicUser.jobs.DETAIL1}>GST Filing</NavLink>
                            <div className="twm-jobs-available">1526 Jobs Available</div>
                        </div>
                    </div>
                </div>
                {/*18*/}
                <div className="swiper-slide">
                    <div className="job-categories-home-5">
                        <div className="twm-media cat-bg-clr-2">
                            <JobZImage src="images/demand_services_icons/Annual.png" alt="" />
                        </div>
                        <div className="twm-content">
                            <NavLink to={publicUser.jobs.DETAIL1}>Annual Compliances</NavLink>
                            <div className="twm-jobs-available">168 Jobs Available</div>
                        </div>
                    </div>
                </div>
                {/*19*/}
                <div className="swiper-slide">
                    <div className="job-categories-home-5">
                        <div className="twm-media cat-bg-clr-4">
                            <JobZImage src="images/demand_services_icons/iso.png" alt="" />
                        </div>
                        <div className="twm-content">
                            <NavLink to={publicUser.jobs.DETAIL1}>ISO Registration</NavLink>
                            <div className="twm-jobs-available">300 Jobs Available</div>
                        </div>
                    </div>
                </div>
                {/*20*/}
                <div className="swiper-slide">
                    <div className="job-categories-home-5">
                        <div className="twm-media cat-bg-clr-1">
                            <JobZImage src="images/demand_services_icons/Trademark_Objection.png" alt="" />
                        </div>
                        <div className="twm-content">
                            <NavLink to={publicUser.jobs.DETAIL1}>Trademark Objection Solution</NavLink>
                            <div className="twm-jobs-available">125 Jobs Available</div>
                        </div>
                    </div>
                </div>
                {/*21*/}
                <div className="swiper-slide">
                    <div className="job-categories-home-5">
                        <div className="twm-media cat-bg-clr-3">
                            <JobZImage src="images/demand_services_icons/Trademark_Opposition.png" alt="" />
                        </div>
                        <div className="twm-content">
                            <NavLink to={publicUser.jobs.DETAIL1}>Trademark Opposition Solution</NavLink>
                            <div className="twm-jobs-available">450 Jobs Available</div>
                        </div>
                    </div>
                </div>
                {/*22*/}
                <div className="swiper-slide">
                    <div className="job-categories-home-5">
                        <div className="twm-media cat-bg-clr-2">
                            <JobZImage src="images/demand_services_icons/Trademark_Infrigment.png" alt="" />
                        </div>
                        <div className="twm-content">
                            <NavLink to={publicUser.jobs.DETAIL1}>Trademark Infringement Solution</NavLink>
                            <div className="twm-jobs-available">95 Jobs Available</div>
                        </div>
                    </div>
                </div>
                {/*23*/}
                <div className="swiper-slide">
                    <div className="job-categories-home-5">
                        <div className="twm-media cat-bg-clr-4">
                            <JobZImage src="images/demand_services_icons/Shop.png" alt="" />
                        </div>
                        <div className="twm-content">
                            <NavLink to={publicUser.jobs.DETAIL1}>Sope Act Registration</NavLink>
                            <div className="twm-jobs-available">35 Jobs Available</div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Add Pagination */}
            <div className="swiper-button-prev" />
            <div className="swiper-button-next" />
        </div>
    </div>
</div>
            </div>
            {/* Recruiters END */}
           {/* How It Work START */}
            <div className="section-full site-bg-primary twm-how-it-work-1-area">
                <div className="container">
                    <div className="section-content">
                        <div className="twm-how-it-work-1-content">
                            <div className="row">
                                <div className="col-xl-5 col-lg-12 col-md-12">
                                    <div className="twm-how-it-work-1-left">
                                        <div className="twm-how-it-work-1-section">
                                            {/* title="" START*/}
                                            <div className="section-head left wt-small-separator-outer">
                                                <div className="wt-small-separator">
                                                    <div>How it Works</div>
                                                </div>
                                                <h2>Follow our steps we will help you.</h2>
                                            </div>
                                            {/* title="" END*/}
                                            <div className="twm-step-section-4">
                                                <ul>
                                                    <li>
                                                        <div className="twm-step-count bg-clr-sky-light">01</div>
                                                        <div className="twm-step-content">
                                                            <h4 className="twm-title">Contact Us First</h4>
                                                            <p>You need to create an account to find the best and preferred job.</p>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="twm-step-count bg-clr-yellow-light">02</div>
                                                        <div className="twm-step-content">
                                                            <h4 className="twm-title">Consult With Us</h4>
                                                            <p>After creating an account, search for your favorite job.</p>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="twm-step-count bg-clr-pink-light">03</div>
                                                        <div className="twm-step-content">
                                                            <h4 className="twm-title">Invest Money</h4>
                                                            <p>After creating the account, you have to apply for the desired job.</p>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="twm-step-count bg-clr-green-light">04</div>
                                                        <div className="twm-step-content">
                                                            <h4 className="twm-title">Get Business Growth</h4>
                                                            <p>Upload your resume after filling all the relevant information.</p>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-7 col-lg-12 col-md-12">
                                    <div className="twm-how-it-right-section">
                                        <div className="twm-media">
                                            <div className="twm-bg-circle"><JobZImage src="images/home-4/how-it-work/bg-circle-large.png" alt="" /></div>
                                            <div className="twm-block-left anm" data-speed-x={-4} data-speed-scale={-25}><JobZImage src="images/home-4/how-it-work/block-left.png" alt="" /></div>
                                            <div className="twm-block-right anm" data-speed-x={-4} data-speed-scale={-25}><JobZImage src="images/home-4/how-it-work/block-right.png" alt="" /></div>
                                            <div className="twm-main-bg anm" data-wow-delay="1000ms" data-speed-x={2} data-speed-y={2}><JobZImage src="images/home-4/how-it-work/main-bg.png" alt="" /></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* How It Work END */}
            {/* ABOUT SECTION START */}
            <div className="section-full p-t120 p-b90 site-bg-gray twm-about-1-area">
                <div className="container">
                    <div className="twm-about-1-section-wrap">
                        <div className="row">
                            <div className="col-lg-6 col-md-12">
                                <div className="twm-about-1-section">
                                    <div className="twm-media">
                                        <JobZImage src="images/home-4/about/ab-1_final.png" alt="" />
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12">
                                <div className="twm-about-1-section-right">
                                    {/* title="" START*/}
                                    <div className="section-head left wt-small-separator-outer">
                                        <div className="wt-small-separator site-text-primary">
                                            <div>Choose Your Expert </div>
                                        </div>
                                        <h2 className="wt-title">Choose a dedicated, personalized expert tailored to your specific needs—someone who will guide you, offer strategic solutions, and provide hands-Hold support every step of the way.</h2>
                                    </div>
                                    {/* title="" END*/}
                                    <ul className="description-list">
                                        <li>
                                            <i className="feather-check" />
                                            Tradmark & Copyright Expert - IPR
                                        </li>
                                        <li>
                                            <i className="feather-check" />
                                            Company Registration & Compliances Expert - ROC
                                        </li>
                                        <li>
                                            <i className="feather-check" />
                                            Certification & Licenses Expert
                                        </li>
                                        <li>
                                            <i className="feather-check" />
                                            Finance & Accounts Expert
                                        </li>
                                        <li>
                                            <i className="feather-check" />
                                            Web & Graphics Expert - Digital
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="twm-about-1-bottom-wrap">
                        <div className="row">
                            <div className="col-lg-3 col-md-6">
                                {/*icon-block-1*/}
                                <div className="twm-card-blocks">
                                    <div className="twm-icon pink">
                                        <JobZImage src="images/main-slider/slider2/icon-2.png" alt="" />
                                    </div>
                                    <div className="twm-content">
                                        <div className="tw-count-number text-clr-pink">
                                            <span className="counter">
                                                <CountUp end={20} duration={8} />
                                            </span> +
                                        </div>
                                        <p className="icon-content-info">Years Experienced Experts </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6">
                                {/*icon-block-2*/}
                                <div className="twm-card-blocks-2">
                                    <div className="twm-pics">
                                        <span><JobZImage src="images/main-slider/slider2/user/u-1.jpg" alt="" /></span>
                                        <span><JobZImage src="images/main-slider/slider2/user/u-2.jpg" alt="" /></span>
                                        <span><JobZImage src="images/main-slider/slider2/user/u-3.jpg" alt="" /></span>
                                        <span><JobZImage src="images/main-slider/slider2/user/u-4.jpg" alt="" /></span>
                                        <span><JobZImage src="images/main-slider/slider2/user/u-5.jpg" alt="" /></span>
                                        <span><JobZImage src="images/main-slider/slider2/user/u-6.jpg" alt="" /></span>
                                    </div>
                                    <div className="twm-content">
                                        <div className="tw-count-number text-clr-green">
                                            <span className="counter">
                                                <CountUp end={2} duration={10} />
                                            </span>K+
                                        </div>
                                        <p className="icon-content-info">Happy Clients</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6">
                                {/*icon-block-3*/}
                                <div className="twm-card-blocks">
                                    <div className="twm-icon">
                                        <JobZImage src="images/main-slider/slider2/icon-1.png" alt="" />
                                    </div>
                                    <div className="twm-content">
                                        <div className="tw-count-number text-clr-sky">
                                            <span className="counter">
                                                <CountUp end={99} duration={10} />
                                            </span>+
                                        </div>
                                        <p className="icon-content-info">Trusted by Top Brands</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6">
                                {/*icon-block-3*/}
                                <div className="twm-card-blocks">
                                    <div className="twm-icon">
                                        <JobZImage src="images/main-slider/slider2/icon-1.png" alt="" />
                                    </div>
                                    <div className="twm-content">
                                        <div className="tw-count-number text-clr-sky">
                                            <span className="counter">
                                                <CountUp end={99} duration={10} />
                                            </span>%
                                        </div>
                                        <p className="icon-content-info">Positive Success Rate</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* ABOUT SECTION END */}
              {/* EXPLORE NEW LIFE START */}
                        <div className="section-full site-bg-light-purple twm-for-employee-4">
                            <div className="container">
                                <div className="section-content">
                                    <div className="twm-for-employee-content">
                                        <div className="row">
                                            <div className="col-xl-5 col-lg-12 col-md-12">
                                                <div className="twm-explore-content-outer2">
                                                    <div className="twm-explore-top-section">
                                                        {/* title="" START*/}
                                                        <div className="section-head left wt-small-separator-outer">
                                                            {/* <div className="wt-small-separator site-text-primary">
                                                                <div>About</div>
                                                            </div> */}
                                                            <h2>Why Choose UniCX  </h2>
                                                            <p>At UniCX, we are dedicated to helping you with the best of our services, backed by the right practices and a strategic approach. Our mission is to simplify complex processes and deliver reliable, results-driven solutions tailored to your business needs.</p>
                                                        </div>
                                                        {/* title="" END*/}
                                                            <div class="twm-title-large">
                                                                <div class="twm-title-small">1) Personalized Attention</div>
                                                                <p>One-on-One Expert support tailored to your unique needs.</p>
                                                            </div>
                                                            <div class="twm-title-large">
                                                                <div class="twm-title-small">2) Strategic Guidance</div>
                                                                <p>Tailored advice and smart solutions for your desired Goals.</p>
                                                            </div>
                                                            <div class="twm-title-large">
                                                                <div class="twm-title-small">3) Hands-On Support</div>
                                                                <p>Expert guidance every step, ensuring clarity and confidence.</p>
                                                            </div>
                                                            <div class="twm-title-large">
                                                                <div class="twm-title-small">4) Goal-Focused Approach</div>
                                                                <p>We don’t just advise—we help you achieve real, measurable outcomes.</p>
                                                            </div>
                                                            <div class="twm-title-large">
                                                                <div class="twm-title-small">5) Problem-Solving Expertise</div>
                                                                <p>Proven strategies from experts to solve challenges.</p>
                                                            </div>
                                                            <div class="twm-title-large">
                                                                <div class="twm-title-small">6) Direct Access</div>
                                                                <p>Direct access to expert ensures faster communication.</p>
                                                            </div>
                                                            <div class="twm-title-large">
                                                                <div class="twm-title-small">7) Accelerated Results</div>
                                                                <p>Save time with Expert-led solutions, eliminate guesswork.</p>
                                                            </div>

                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-xl-7 col-lg-12 col-md-12">
                                                <div className="twm-explore-right-section">
                                                    <div className="twm-media">
                                                        <div className="twm-bg-circle"><JobZImage src="images/home-4/bg-circle.png" alt="" /></div>
                                                        <div className="twm-employee-pic"><JobZImage src="images/Why_Choose_UniCX/Final_WCU.png" alt="" /></div>
                                                        <div className="twm-shot-pic1  anm" data-speed-x={-4} data-speed-scale={-25}><JobZImage src="images/home-4/sq-1.png" alt="" /></div>
                                                        <div className="twm-shot-pic2 anm" data-wow-delay="1000ms" data-speed-x={2} data-speed-y={2}><JobZImage src="images/home-4/triangle.png" alt="" /></div>
                                                        <div className="twm-shot-pic3  anm" data-speed-x={-4} data-speed-scale={-25}><JobZImage src="images/home-4/circle.png" alt="" /></div>
                                                    </div>
                                                    {/*block 1*/}
                                                    <div className="counter-outer-two one anm" data-speed-y={-2} data-speed-scale={15} data-speed-opacity={1}>
                                                        <div className="icon-content">
                                                            <div className="tw-count-number text-clr-yellow-2">
                                                                <span className="counter">
                                                                    <CountUp end={5} duration={10} />
                                                                </span>M+</div>
                                                            <p className="icon-content-info">Million daily active users</p>
                                                        </div>
                                                    </div>
                                                    {/*block 2*/}
                                                    <div className="counter-outer-two two anm" data-speed-y={2} data-speed-scale={15} data-speed-opacity={5}>
                                                        <div className="icon-content">
                                                            <div className="tw-count-number text-clr-green">
                                                                <span className="counter">
                                                                    <CountUp end={9} duration={10} />
                                                                </span>K+</div>
                                                            <p className="icon-content-info">Open job positions</p>
                                                        </div>
                                                    </div>
                                                    {/*block 3*/}
                                                    <div className="counter-outer-two three anm" data-speed-x={-4} data-speed-scale={-25}>
                                                        <div className="icon-content">
                                                            <div className="tw-count-number text-clr-pink">
                                                                <span className="counter">
                                                                    <CountUp end={2} duration={10} />
                                                                </span>M+</div>
                                                            <p className="icon-content-info">Million stories shared</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* EXPLORE NEW LIFE END */}

            {/* TOP COMPANIES START */}
            <div className="section-full p-t120 p-b90 site-bg-white twm-companies-wrap">
                {/* title="" START*/}
                <div className="section-head center wt-small-separator-outer">
                    <div className="wt-small-separator site-text-primary">
                        <div>Top Companies</div>
                    </div>
                    <h2 className="wt-title">Our Valued customers</h2>
                </div>
                {/* title="" END*/}
                <div className="container">
                    <div className="section-content">
                        <div className="owl-carousel home-client-carousel3 owl-btn-vertical-center">
                            {Array.from({length: 50}, (_, i) => (
  <div className="item" key={i}>
    <div className="ow-client-logo">
      <div className="client-logo client-logo-media">
        <NavLink to={publicUser.employer.LIST}>
          <JobZImage src={`images/Client_Photos/${i + 1}.svg`} alt="" />
        </NavLink>
      </div>
    </div>
  </div>
))}
                        </div>
                    </div>
                    <div className="twm-company-approch2-outer">
                        <div className="twm-company-approch2">
                            <div className="row">
                                {/*block 1*/}
                                <div className="col-lg-4 col-md-4">
                                    <div className="counter-outer-two">
                                        <div className="icon-content">
                                            <div className="tw-count-number site-text-black">
                                                <span className="counter">
                                                    <CountUp end={5} duration={10} />
                                                    </span>M+</div>
                                            <p className="icon-content-info">Million daily active users</p>
                                        </div>
                                    </div>
                                </div>
                                {/*block 2*/}
                                <div className="col-lg-4 col-md-4">
                                    <div className="counter-outer-two">
                                        <div className="icon-content">
                                            <div className="tw-count-number site-text-black">
                                                <span className="counter">
                                                    <CountUp end={9} duration={10} />
                                                    </span>K+</div>
                                            <p className="icon-content-info">Open job positions</p>
                                        </div>
                                    </div>
                                </div>
                                {/*block 3*/}
                                <div className="col-lg-4 col-md-4">
                                    <div className="counter-outer-two">
                                        <div className="icon-content">
                                            <div className="tw-count-number site-text-black">
                                                <span className="counter">
                                                    <CountUp end={2} duration={10} />
                                                    </span>M+</div>
                                            <p className="icon-content-info">Million stories shared</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* TOP COMPANIES END */}

            {/* OUR BLOG START */}
            <div className="section-full p-t120 p-b90 site-bg-gray bg-cover overlay-wraper" style={{ backgroundImage: `url(${publicUrlFor("images/background/bg-2.jpg")})` }}>
                <div className="overlay-main site-bg-primary opacity-01" />
                <div className="container">
                    {/* title="" START*/}
                    <div className="section-head center wt-small-separator-outer">
                        <div className="wt-small-separator site-text-primary">
                            <div>Our Blogs</div>
                        </div>
                        <h2 className="wt-title site-text-white">CASE STUDIES & ACHIEVEMENTS</h2>
                    </div>
                    {/* title="" END*/}
                    <div className="section-content">
                        <div className="row d-flex justify-content-center">
                            <div className="col-lg-5 col-md-12 m-b30">
                                {/*Block one*/}
                                <div className="blog-post twm-blog-post-2-outer">
                                    <div className="wt-post-media">
                                        <NavLink to={publicUser.blog.DETAIL}><JobZImage src="images/blog/latest-2/l-1.jpg" alt="" /></NavLink>
                                    </div>
                                    <div className="wt-post-info">
                                        <div className="wt-post-meta ">
                                            <ul>
                                                <li className="post-date">April 05, 2023</li>
                                            </ul>
                                        </div>
                                        <div className="wt-post-title ">
                                            <h4 className="post-title">
                                                <NavLink to={publicUser.blog.DETAIL}>
                                                    How to convince recruiters and get your
                                                    dream job. Get behind the wheel!
                                                </NavLink>
                                            </h4>
                                        </div>
                                        <div className="wt-post-readmore ">
                                            <NavLink to={publicUser.blog.DETAIL} className="site-button-link site-text-secondry">Read More</NavLink>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-7 col-md-12">
                                <div className="twm-blog-post-wrap-right">
                                    {/*Block two*/}
                                    <div className="blog-post twm-blog-post-1-outer shadow-none  m-b30">
                                        <div className="wt-post-info">
                                            <div className="wt-post-meta ">
                                                <ul>
                                                    <li className="post-date">March 05, 2023</li>
                                                    <li className="post-author">By <NavLink to={publicUser.candidate.DETAIL1}>David Wish</NavLink></li>
                                                </ul>
                                            </div>
                                            <div className="wt-post-title ">
                                                <h4 className="post-title">
                                                    <NavLink to={publicUser.blog.DETAIL}>5 things to know about the March
                                                        2023 jobs report</NavLink>
                                                </h4>
                                            </div>
                                            <div className="wt-post-text ">
                                                <p>
                                                    New chip traps clusters of migrating tumor cells asperiortenetur, blanditiis.
                                                </p>
                                            </div>
                                            <div className="wt-post-readmore ">
                                                <NavLink to={publicUser.blog.DETAIL} className="site-button-link site-text-primary">Read More</NavLink>
                                            </div>
                                        </div>
                                    </div>
                                    {/*Block three*/}
                                    <div className="blog-post twm-blog-post-1-outer shadow-none  m-b30">
                                        <div className="wt-post-info">
                                            <div className="wt-post-meta ">
                                                <ul>
                                                    <li className="post-date">March 05, 2023</li>
                                                    <li className="post-author">By <NavLink to={publicUser.candidate.DETAIL1}>Mike Doe</NavLink></li>
                                                </ul>
                                            </div>
                                            <div className="wt-post-title ">
                                                <h4 className="post-title">
                                                    <NavLink to={publicUser.blog.DETAIL}>Job Board is the most important
                                                        sector in the world</NavLink>
                                                </h4>
                                            </div>
                                            <div className="wt-post-text ">
                                                <p>
                                                    New chip traps clusters of migrating tumor cells asperiortenetur, blanditiis.
                                                </p>
                                            </div>
                                            <div className="wt-post-readmore ">
                                                <NavLink to={publicUser.blog.DETAIL} className="site-button-link site-text-primary">Read More</NavLink>
                                            </div>
                                        </div>
                                    </div>
                                    {/*Block four*/}
                                    <div className="blog-post twm-blog-post-1-outer shadow-none  m-b30">
                                        <div className="wt-post-info">
                                            <div className="wt-post-meta ">
                                                <ul>
                                                    <li className="post-date">March 05, 2023</li>
                                                    <li className="post-author">By <NavLink to={publicUser.candidate.DETAIL1}>David Wish</NavLink></li>
                                                </ul>
                                            </div>
                                            <div className="wt-post-title ">
                                                <h4 className="post-title">
                                                    <NavLink to={publicUser.blog.DETAIL}>5 things to know about the March
                                                        2023 jobs report</NavLink>
                                                </h4>
                                            </div>
                                            <div className="wt-post-text ">
                                                <p>
                                                    New chip traps clusters of migrating tumor cells asperiortenetur, blanditiis.
                                                </p>
                                            </div>
                                            <div className="wt-post-readmore ">
                                                <NavLink to={publicUser.blog.DETAIL} className="site-button-link site-text-primary">Read More</NavLink>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* OUR BLOG END */}

            {/* TESTIMONIAL SECTION START */}
            <div className="section-full p-t120 p-b90 site-bg-white twm-testimonial-v-area">
                <div className="container">
                    <div className="section-content">
                        <div className="twm-testimonial-v-section">
                            <div className="row">
                                <div className="col-xl-5 col-lg-12 col-md-12">
                                    <div className="twm-explore-content-outer2">
                                        <div className="twm-explore-top-section">
                                            {/* title="" START*/}
                                            <div className="section-head left wt-small-separator-outer">
                                                <div className="wt-small-separator site-text-primary">
                                                    <div>Testimonials </div>
                                                </div>
                                                <h2>Quotes from our
                                                    customer about us</h2>
                                                <p>You need to create an account to find the best and preferred job. lorem
                                                    Ipsum is simply dummy text of the printing and typesetting the standard dummy text ever since the  when an printer took.</p>
                                            </div>
                                            {/* title="" END*/}
                                            <div className="twm-read-more">
                                                <NavLink to={publicUser.pages.ABOUT} className="site-button">Show All Quotes</NavLink>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-7 col-lg-12 col-md-12">
                                    <div className="v-testimonial-wrap">
                                        <div className="v-testi-dotted-pic">
                                            <JobZImage src="images/home-6/testimonial/dotted-block.png" alt="#" />
                                        </div>
                                        {/* Swiper */}
                                        <div className="swiper-container v-testimonial-slider">
                                            <div className="swiper-wrapper">
                                                {/*block 1*/}
                                                <div className="swiper-slide">
                                                    <div className="testimonials-v">
                                                        <div className="twm-testi-media">
                                                            <JobZImage src="images/home-6/testimonial/pic1.jpg" alt="#" />
                                                        </div>
                                                        <div className="testimonial-v-content">
                                                            <div className="t-testimonial-top">
                                                                <div className="t-quote"><i className="fa fa-quote-left" /></div>
                                                                <div className="t-rating">
                                                                    <span><i className="fa fa-star" /></span>
                                                                    <span><i className="fa fa-star" /></span>
                                                                    <span><i className="fa fa-star" /></span>
                                                                    <span><i className="fa fa-star" /></span>
                                                                    <span><i className="fa fa-star" /></span>
                                                                </div>
                                                            </div>
                                                            <div className="t-discription">I have minim mollit non deserunt ullamco est sit aliqua
                                                                dolor do Eam et sint. Velit officia consequat.
                                                            </div>
                                                            <div className="twm-testi-detail">
                                                                <div className="twm-testi-name">Guy Hawkins</div>
                                                                <div className="twm-testi-position">UI/UX Designer</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                {/*block 2*/}
                                                <div className="swiper-slide">
                                                    <div className="testimonials-v">
                                                        <div className="twm-testi-media">
                                                            <JobZImage src="images/home-6/testimonial/pic2.jpg" alt="#" />
                                                        </div>
                                                        <div className="testimonial-v-content">
                                                            <div className="t-testimonial-top">
                                                                <div className="t-quote"><i className="fa fa-quote-left" /></div>
                                                                <div className="t-rating">
                                                                    <span><i className="fa fa-star" /></span>
                                                                    <span><i className="fa fa-star" /></span>
                                                                    <span><i className="fa fa-star" /></span>
                                                                    <span><i className="fa fa-star" /></span>
                                                                    <span><i className="fa fa-star" /></span>
                                                                </div>
                                                            </div>
                                                            <div className="t-discription">I have minim mollit non deserunt ullamco est sit aliqua
                                                                dolor do Eam et sint. Velit officia consequat.
                                                            </div>
                                                            <div className="twm-testi-detail">
                                                                <div className="twm-testi-name">Guy Hawkins</div>
                                                                <div className="twm-testi-position">UI/UX Designer</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                {/*block 3*/}
                                                <div className="swiper-slide">
                                                    <div className="testimonials-v">
                                                        <div className="twm-testi-media">
                                                            <JobZImage src="images/home-6/testimonial/pic3.jpg" alt="#" />
                                                        </div>
                                                        <div className="testimonial-v-content">
                                                            <div className="t-testimonial-top">
                                                                <div className="t-quote"><i className="fa fa-quote-left" /></div>
                                                                <div className="t-rating">
                                                                    <span><i className="fa fa-star" /></span>
                                                                    <span><i className="fa fa-star" /></span>
                                                                    <span><i className="fa fa-star" /></span>
                                                                    <span><i className="fa fa-star" /></span>
                                                                    <span><i className="fa fa-star" /></span>
                                                                </div>
                                                            </div>
                                                            <div className="t-discription">I have minim mollit non deserunt ullamco est sit aliqua
                                                                dolor do Eam et sint. Velit officia consequat.
                                                            </div>
                                                            <div className="twm-testi-detail">
                                                                <div className="twm-testi-name">Guy Hawkins</div>
                                                                <div className="twm-testi-position">UI/UX Designer</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                {/*block 4*/}
                                                <div className="swiper-slide">
                                                    <div className="testimonials-v">
                                                        <div className="twm-testi-media">
                                                            <JobZImage src="images/home-6/testimonial/pic1.jpg" alt="#" />
                                                        </div>
                                                        <div className="testimonial-v-content">
                                                            <div className="t-testimonial-top">
                                                                <div className="t-quote"><i className="fa fa-quote-left" /></div>
                                                                <div className="t-rating">
                                                                    <span><i className="fa fa-star" /></span>
                                                                    <span><i className="fa fa-star" /></span>
                                                                    <span><i className="fa fa-star" /></span>
                                                                    <span><i className="fa fa-star" /></span>
                                                                    <span><i className="fa fa-star" /></span>
                                                                </div>
                                                            </div>
                                                            <div className="t-discription">I have minim mollit non deserunt ullamco est sit aliqua
                                                                dolor do Eam et sint. Velit officia consequat.
                                                            </div>
                                                            <div className="twm-testi-detail">
                                                                <div className="twm-testi-name">Guy Hawkins</div>
                                                                <div className="twm-testi-position">UI/UX Designer</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* Add Pagination */}
                                            <div className="swiper-pagination" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* TESTIMONIAL SECTION END */}
            {/* OUR BLOG START */}
            <div className="section-full p-t120 p-b90 site-bg-gray bg-cover overlay-wraper" style={{ backgroundImage: `url(${publicUrlFor("images/background/bg-2.jpg")})` }}>
                <div className="overlay-main site-bg-primary opacity-01" />
                <div className="container">
                    {/* title="" START*/}
                    <div className="section-head center wt-small-separator-outer">
                        <div className="wt-small-separator site-text-primary">
                            <div>Our Blogs</div>
                        </div>
                        <h2 className="wt-title site-text-white">Latest Article</h2>
                    </div>
                    {/* title="" END*/}
                    <div className="section-content">
                        <div className="row d-flex justify-content-center">
                            <div className="col-lg-4 col-md-6 m-b30">
                                {/*Block one*/}
                                <div className="blog-post twm-blog-post-2-outer">
                                    <div className="wt-post-media">
                                        <NavLink to={publicUser.blog.DETAIL}><JobZImage src="images/blog/latest-2/l-4.jpg" alt="" /></NavLink>
                                    </div>
                                    <div className="wt-post-info">
                                        <div className="wt-post-meta ">
                                            <ul>
                                                <li className="post-date">April 12, 2023</li>
                                            </ul>
                                        </div>
                                        <div className="wt-post-title ">
                                            <h4 className="post-title">
                                                <NavLink to={publicUser.blog.DETAIL}>
                                                    How to convince recruiters and get your
                                                    dream job.
                                                </NavLink>
                                            </h4>
                                        </div>
                                        <div className="wt-post-readmore ">
                                            <NavLink to={publicUser.blog.DETAIL} className="site-button-link site-text-secondry">Read More</NavLink>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 m-b30">
                                {/*Block Two*/}
                                <div className="blog-post twm-blog-post-2-outer">
                                    <div className="wt-post-media">
                                        <NavLink to={publicUser.blog.DETAIL}><JobZImage src="images/blog/latest-2/l-5.jpg" alt="" /></NavLink>
                                    </div>
                                    <div className="wt-post-info">
                                        <div className="wt-post-meta ">
                                            <ul>
                                                <li className="post-date">April 14, 2023</li>
                                            </ul>
                                        </div>
                                        <div className="wt-post-title ">
                                            <h4 className="post-title">
                                                <NavLink to={publicUser.blog.DETAIL}>
                                                    How to convince recruiters and get your
                                                    dream job.
                                                </NavLink>
                                            </h4>
                                        </div>
                                        <div className="wt-post-readmore ">
                                            <NavLink to={publicUser.blog.DETAIL} className="site-button-link site-text-secondry">Read More</NavLink>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 m-b30">
                                {/*Block Three*/}
                                <div className="blog-post twm-blog-post-2-outer">
                                    <div className="wt-post-media">
                                        <NavLink to={publicUser.blog.DETAIL}><JobZImage src="images/blog/latest-2/l-6.jpg" alt="" /></NavLink>
                                    </div>
                                    <div className="wt-post-info">
                                        <div className="wt-post-meta ">
                                            <ul>
                                                <li className="post-date">April 18, 2023</li>
                                            </ul>
                                        </div>
                                        <div className="wt-post-title ">
                                            <h4 className="post-title">
                                                <NavLink to={publicUser.blog.DETAIL}>
                                                    How to convince recruiters and get your
                                                    dream job.
                                                </NavLink>
                                            </h4>
                                        </div>
                                        <div className="wt-post-readmore ">
                                            <NavLink to={publicUser.blog.DETAIL} className="site-button-link site-text-secondry">Read More</NavLink>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* OUR BLOG END */}
            {/* FAQ SECTION START */}

         <div className="section-full p-t120  p-b90 site-bg-white">
                <div className="container">
                    <div className="section-content">
                        <div className="twm-tabs-style-1 center">
                            <ul className="nav nav-tabs" id="myTab" role="tablist">
                                <li className="nav-item" role="presentation">
                                    <button className="nav-link active" data-bs-toggle="tab" data-bs-target="#General" type="button" role="tab">General</button>
                                </li>
                                <li className="nav-item" role="presentation">
                                    <button className="nav-link" data-bs-toggle="tab" data-bs-target="#Jobs" type="button" role="tab" aria-controls="Jobs">Jobs</button>
                                </li>
                                <li className="nav-item" role="presentation">
                                    <button className="nav-link" data-bs-toggle="tab" data-bs-target="#Payment" type="button" role="tab" aria-controls="Payment">Payment</button>
                                </li>
                                <li className="nav-item" role="presentation">
                                    <button className="nav-link" data-bs-toggle="tab" data-bs-target="#Return" type="button" role="tab" aria-controls="Return">Return</button>
                                </li>
                            </ul>
                            <div className="tab-content" id="myTabContent">
                                {/*Tabs content one*/}
                                <div className="tab-pane fade show active" id="General" role="tabpanel">
                                    <SectionFaqGeneral />
                                </div>
                                {/*Tabs content two*/}
                                <div className="tab-pane fade" id="Jobs" role="tabpanel">
                                    <SectionFaqJobs />
                                </div>
                                {/*Tabs content three*/}
                                <div className="tab-pane fade" id="Payment" role="tabpanel">
                                    <SectionFaqPayments />
                                </div>
                                {/*Tabs content Four*/}
                                <div className="tab-pane fade" id="Return" role="tabpanel">
                                    <SectionFaqReturn />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Home1Page;