import React from 'react';
import Link from 'next/link';
import {FaTools, FaWarehouse, FaTruck, FaCalculator, FaSign, FaHardHat, FaUserTie, FaPrint} from 'react-icons/fa';

interface JobPositionProps {
    title: string;
    icon: JSX.Element;
    summary: string;
    qualifications: string[];
    responsibilities: string[];
    jobType?: string;
    compensation?: string;
    benefits?: string;
    conditionalOffer?: boolean;
}

function JobPosition({
                         title,
                         icon,
                         summary,
                         qualifications,
                         responsibilities,
                         jobType,
                         compensation,
                         benefits,
                         conditionalOffer,
                     }: JobPositionProps) {
    return (
        <div className="w-full max-w-4xl mx-auto bg-black/90 p-2 rounded-2xl mb-6 shadow-xl">
            <div className="bg-white p-4 md:p-5 rounded-2xl border border-black/10">
                <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F7D117] text-xl text-black shadow-sm">
                        {icon}
                    </div>

                    <h2 className="text-xl md:text-2xl font-bold text-black leading-tight">
                        {title}
                    </h2>
                </div>

                <p className="font-sans text-sm text-gray-700 leading-relaxed mb-4">
                    <strong>Position Summary:</strong> {summary}
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div>
                        <h3 className="text-base font-bold text-black mb-2">
                            Qualifications
                        </h3>

                        <ul className="list-disc pl-5 text-gray-700 font-sans text-sm leading-snug space-y-1">
                            {qualifications.map((qualification, index) => (
                                <li key={index}>{qualification}</li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-base font-bold text-black mb-2">
                            Duties & Responsibilities
                        </h3>

                        <ul className="list-disc pl-5 text-gray-700 font-sans text-sm leading-snug space-y-1">
                            {responsibilities.map((responsibility, index) => (
                                <li key={index}>{responsibility}</li>
                            ))}
                        </ul>
                    </div>
                </div>

                {conditionalOffer && (
                    <p className="mt-4 font-sans text-sm text-gray-700">
                        Following a conditional offer, employment is contingent on passing a pre-employment drug
                        test and completing a satisfactory background check.
                    </p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-5 pt-4 border-t border-gray-200">
                    {jobType && (
                        <div className="rounded-xl bg-gray-50 p-3 border border-gray-100">
                            <h3 className="text-sm font-bold text-black mb-1">
                                Job Type
                            </h3>
                            <p className="text-gray-700 font-sans text-sm">{jobType}</p>
                        </div>
                    )}

                    {compensation && (
                        <div className="rounded-xl bg-gray-50 p-3 border border-gray-100">
                            <h3 className="text-sm font-bold text-black mb-1">
                                Compensation
                            </h3>
                            <p className="text-gray-700 font-sans text-sm">
                                {compensation}
                            </p>
                        </div>
                    )}

                    {benefits && (
                        <div className="rounded-xl bg-gray-50 p-3 border border-gray-100">
                            <h3 className="text-sm font-bold text-black mb-1">
                                Benefits
                            </h3>
                            <p className="text-gray-700 font-sans text-sm leading-relaxed">
                                {benefits}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function JobOpportunities() {
    return (
        <section id="job-opportunities" className="relative min-h-screen py-8 bg-[#F7D117] mt-6">
            <div
                className="relative w-full h-48 md:h-64 bg-cover bg-center"
                style={{backgroundImage: "url('/LogoBackground.png')"}}
            >
                <div className="absolute inset-0 flex justify-center items-center px-4">
                    <div className="bg-black/90 p-2 rounded-xl shadow-xl">
                        <div className="bg-[#F7D117] px-5 py-3 rounded-lg border border-white/30">
                            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white text-center tracking-tight">
                                Job Opportunities
                            </h1>
                        </div>
                    </div>
                </div>
            </div>

            <div
                className="container px-5 md:px-8 py-7 mt-8 bg-white rounded-2xl shadow-xl mb-8 max-w-4xl mx-auto border border-black/10">
                <p className="text-left text-base md:text-lg leading-relaxed mb-4 font-sans text-gray-800">
                    Apply now online or in person. <br/>
                    <strong>San Bar Construction Corp.</strong> is an Equal Opportunity Employer and encourages
                    diversity in the workforce.
                </p>

                <p className="text-left text-xl md:text-2xl font-bold leading-relaxed mb-4 text-black">
                    San Bar is a Drug Free Workplace.
                </p>

                <p className="text-left text-base md:text-lg leading-relaxed mb-6 font-sans text-gray-800">
                    To apply, please click the button below and submit your application.
                </p>

                <div className="flex justify-start">
                    <Link href="/job-application">
                        <button
                            className="bg-black hover:bg-gray-900 text-white font-bold py-2.5 px-5 rounded-xl text-base md:text-lg shadow-md transition-transform duration-200 transform hover:scale-105">
                            Apply Here
                        </button>
                    </Link>
                </div>
            </div>

            {/*<JobPosition*/}
            {/*    title="Maintenance Technician"*/}
            {/*    icon={<FaTools />}*/}
            {/*    summary="San Bar Construction Corp. is hiring a full-time Maintenance Technician to maintain, repair, and improve company facilities, ensuring they remain safe, functional, and well-presented."*/}
            {/*    qualifications={[*/}
            {/*        "3+ years of commercial, residential, or industrial maintenance experience preferred",*/}
            {/*        "Working knowledge of electrical, plumbing, HVAC, carpentry, painting, drywall repair, and general building maintenance",*/}
            {/*        "Ability to safely operate hand tools, power tools, ladders, and maintenance equipment",*/}
            {/*        "Strong troubleshooting and problem-solving skills",*/}
            {/*        "Ability to prioritize multiple assignments and work independently",*/}
            {/*        "Valid driver's license with a satisfactory driving record",*/}
            {/*        "Ability to pass a background check if required",*/}
            {/*        "Frequently lift and carry up to 50 pounds",*/}
            {/*        "Ability to stand, walk, bend, kneel, climb ladders, and work in confined spaces",*/}
            {/*        "Occasionally work outdoors in varying weather conditions",*/}
            {/*        "Ability to respond to emergency maintenance situations",*/}
            {/*        "Following a conditional offer, employment is contingent on passing a pre-employment drug test and completion of a satisfactory background check",*/}
            {/*        "San Bar Construction Corp. is an Equal Opportunity Employer and encourages diversity in the workforce"*/}
            {/*    ]}*/}
            {/*    responsibilities={[*/}
            {/*        "Perform routine maintenance and repairs throughout office buildings and facilities",*/}
            {/*        "Troubleshoot and repair plumbing, electrical, HVAC, lighting, doors, windows, locks, flooring, drywall, and building systems",*/}
            {/*        "Complete carpentry, painting, patching, and general maintenance projects",*/}
            {/*        "Conduct preventative maintenance inspections and document findings",*/}
            {/*        "Respond promptly to maintenance requests and emergency repairs",*/}
            {/*        "Assemble, install, and relocate office furniture, fixtures, and equipment",*/}
            {/*        "Maintain exterior areas including walkways, parking areas, and landscaping support",*/}
            {/*        "Ensure facilities remain clean, organized, safe, and compliant with company standards",*/}
            {/*        "Perform other duties as assigned"*/}
            {/*    ]}*/}
            {/*    jobType="Full-time"*/}
            {/*    compensation="$19.00 per hour"*/}
            {/*    benefits="Medical, Dental and Vision Insurance, HRA, Supplemental Insurance, Holiday Pay, HWA, 401K, Vacation"*/}
            {/*/>*/}

            {/*<JobPosition*/}
            {/*    title="Sign Designer/Print and Production Technician"*/}
            {/*    icon={<FaPrint />}*/}
            {/*    summary="San Bar Construction Corp. is seeking a Sign Designer/Print and Production Technician to join its in-house sign shop. This hands-on production position focuses on sign design, fabrication setup, and large-format printing rather than traditional or marketing-focused graphic design."*/}
            {/*    qualifications={[*/}
            {/*        "1–2 years of experience in a sign shop or print production role",*/}
            {/*        "High school diploma or equivalent",*/}
            {/*        "Experience in sign design or production, ideally within a fabrication, construction, or municipal signage environment",*/}
            {/*        "Proficiency in Adobe Illustrator is required",*/}
            {/*        "Experience with FlexiPrint, FlexiSign, or similar sign-making software is preferred",*/}
            {/*        "Strong computer skills, including the ability to import and export files and manage digital assets",*/}
            {/*        "Understanding of sign construction processes, including materials, substrates, vinyl application, and lamination; training is provided",*/}
            {/*        "Excellent attention to detail and the ability to manage print queues and prioritize tasks independently",*/}
            {/*        "Strong problem-solving abilities and clear written and verbal communication skills",*/}
            {/*        "Reliable, with consistent attendance, a positive attitude, and a strong work ethic",*/}
            {/*        "Comfortable working in a fast-paced, production-driven environment",*/}
            {/*        "Ability to lift up to 50 pounds occasionally and remain on your feet for extended periods",*/}
            {/*        "Following a conditional offer, employment is contingent on passing a pre-employment drug test and completion of a satisfactory background check",*/}
            {/*        "San Bar Construction Corp. is an Equal Opportunity Employer and encourages diversity in the workforce"*/}
            {/*    ]}*/}
            {/*    responsibilities={[*/}
            {/*        "Collaborate with the sign shop production supervisor and internal departments to design, set up, and print signs that meet project requirements",*/}
            {/*        "Prepare files for printing, plotting, cutting, and laminating using large-format printers and related equipment",*/}
            {/*        "Manage multiple signage projects while ensuring accurate production and timely delivery",*/}
            {/*        "Perform daily, weekly, and monthly maintenance on printers, laminators, and other sign shop equipment",*/}
            {/*        "Ensure materials and supplies are stocked for uninterrupted production",*/}
            {/*        "Occasionally interact with customers to clarify specifications or provide sign proofs"*/}
            {/*    ]}*/}
            {/*    jobType="Full-time"*/}
            {/*    compensation="$23.00 per hour"*/}
            {/*    benefits="Medical, Dental and Vision Insurance, HRA, Supplemental Insurance, Holiday Pay, HWA, 401K, and Vacation"*/}
            {/*/>*/}

            {/*<JobPosition*/}
            {/*    title="Road Construction Foreman"*/}
            {/*    icon={<FaHardHat />}*/}
            {/*    summary="San Bar Construction Corp. is seeking an experienced Road Construction Foreman to supervise and coordinate highway construction crews. This position leads, trains, and delegates work to crew members while ensuring projects are completed safely, efficiently, and on schedule."*/}
            {/*    qualifications={[*/}
            {/*        "5+ years of experience in the highway construction industry",*/}
            {/*        "2–4 years of professional experience as a lead, foreman, or supervisor",*/}
            {/*        "Experience with guardrail installation, sign installation, and highway striping preferred, but not required; on-the-job training is provided",*/}
            {/*        "Strong written and verbal communication skills",*/}
            {/*        "Good understanding of the construction industry",*/}
            {/*        "Ability to perform heavy physical activity and lift heavy objects",*/}
            {/*        "Ability to operate hydraulically operated jackhammers and other heavy equipment used in the industry",*/}
            {/*        "Ability to work outdoors in changing weather conditions",*/}
            {/*        "Must possess a valid driver's license",*/}
            {/*        "Following a conditional offer, employment is contingent on passing a pre-employment drug test and completion of a satisfactory background check",*/}
            {/*        "San Bar Construction Corp. is an Equal Opportunity Employer and encourages diversity in the workforce"*/}
            {/*    ]}*/}
            {/*    responsibilities={[*/}
            {/*        "Coordinate daily tasks according to project plans and adjust work as necessary due to weather or personnel",*/}
            {/*        "Delegate responsibilities and projects to crew members and contractors",*/}
            {/*        "Study project specifications and plan construction procedures",*/}
            {/*        "Provide leadership, training, and guidance to crew members through example and knowledge sharing",*/}
            {/*        "Plan work schedules to maximize production while maintaining high performance standards",*/}
            {/*        "Ensure the safe operation and transportation of equipment",*/}
            {/*        "Instruct crews on required procedures and work methods",*/}
            {/*        "Monitor and work alongside crew members to ensure successful project completion",*/}
            {/*        "Maintain accurate records and ensure required documentation is submitted on time"*/}
            {/*    ]}*/}
            {/*    jobType="Full-time"*/}
            {/*    compensation="Dependent on experience"*/}
            {/*    benefits="Medical, Dental and Vision Insurance, HRA, Supplemental Insurance, Holiday Pay, HWA, 401K"*/}
            {/*/>*/}

            {/*<JobPosition*/}
            {/*    title="Traffic Sign Technician"*/}
            {/*    icon={<FaSign/>}*/}
            {/*    summary="San Bar Construction Corp. is hiring a full-time, entry-level Traffic Sign Technician to support the production of signs, banners, and digitally printed media for roadway construction projects. Industry experience is not required, and training will be provided for candidates eager to learn and grow with the company."*/}
            {/*    qualifications={[*/}
            {/*        "No industry experience required; training will be provided",*/}
            {/*        "Detail-oriented",*/}
            {/*        "Dependable and reliable",*/}
            {/*        "Ability to work in a fast-paced environment",*/}
            {/*        "Ability to work independently and as part of a team",*/}
            {/*        "Self-starter",*/}
            {/*        "Ability to manage multiple tasks",*/}
            {/*        "Ability to lift 25 to 30 lbs.",*/}
            {/*        "Ability to stand for long periods",*/}
            {/*        "Knowledge of and experience using a tape measure preferred",*/}
            {/*        "Good communication skills",*/}
            {/*        "Following a conditional offer, employment is contingent upon passing a pre-employment drug test and completing a satisfactory background check",*/}
            {/*        "San Bar Construction Corp. is an Equal Opportunity Employer and encourages diversity in the workforce"*/}
            {/*    ]}*/}
            {/*    responsibilities={[*/}
            {/*        "Manufacture signs, banners, and digitally printed media",*/}
            {/*        "Cut metal, wood, and other materials according to work orders",*/}
            {/*        "Operate saws and other equipment used in the manufacturing process"*/}
            {/*    ]}*/}
            {/*    jobType="Full-time"*/}
            {/*    compensation="$14.50 per hour"*/}
            {/*    benefits="Medical, dental, and vision insurance; HRA; supplemental insurance; holiday pay; HWA; 401(k); and vacation"*/}
            {/*/>*/}


            {/*<JobPosition*/}
            {/*    title="Senior Project Manager"*/}
            {/*    icon={<FaHardHat />}*/}
            {/*    summary="San Bar Construction Corp. is seeking an experienced Senior Project Manager to oversee roadway infrastructure projects throughout New Mexico. This position is responsible for managing multiple projects from contract award through closeout, coordinating field operations, maintaining client and vendor relationships, and ensuring projects are completed safely, efficiently, and profitably."*/}
            {/*    qualifications={[*/}
            {/*        "Minimum five (5) years of construction management, project management, operations management, or related experience",*/}
            {/*        "Strong organizational, leadership, and communication skills",*/}
            {/*        "Ability to manage multiple projects simultaneously",*/}
            {/*        "Proficiency with Microsoft Office Suite",*/}
            {/*        "Valid driver's license with acceptable driving record",*/}
            {/*        "Ability to read and interpret plans and specifications",*/}
            {/*        "Experience with roadway construction preferred",*/}
            {/*        "Experience with pavement markings preferred",*/}
            {/*        "Experience with traffic control operations preferred",*/}
            {/*        "Experience with guardrail installation preferred",*/}
            {/*        "Experience with roadway signage preferred",*/}
            {/*        "Experience with NMDOT projects preferred",*/}
            {/*        "Experience with public works contracting preferred",*/}
            {/*        "Experience with construction scheduling preferred",*/}
            {/*        "Experience with contract administration preferred",*/}
            {/*        "Experience with estimating and project budgeting preferred"*/}
            {/*    ]}*/}
            {/*    responsibilities={[*/}
            {/*        "Manage multiple roadway construction projects simultaneously",*/}
            {/*        "Receive and administer contracts from award through closeout",*/}
            {/*        "Order and coordinate delivery of pavement marking materials, guardrail components, square tubing, sign materials, and other project-related products",*/}
            {/*        "Schedule field crews, equipment, and project activities",*/}
            {/*        "Coordinate crew assignments and lodging arrangements",*/}
            {/*        "Develop and maintain strong relationships with vendors, customers, subcontractors, and NMDOT personnel",*/}
            {/*        "Track project costs, budgets, profitability, and production",*/}
            {/*        "Prepare and manage change orders, RFIs, submittals, and project documentation",*/}
            {/*        "Conduct frequent field visits throughout New Mexico",*/}
            {/*        "Assist with project billing and payment tracking",*/}
            {/*        "Lead collection efforts and actively monitor Accounts Receivable aging reports",*/}
            {/*        "Work directly with customers, project managers, and accounting personnel to ensure receivables remain current and outstanding balances are collected promptly"*/}
            {/*    ]}*/}
            {/*    jobType="Full-time"*/}
            {/*    compensation="Dependent on Experience"*/}
            {/*    benefits="Medical, Dental and Vision Insurance, Health Reimbursement Account (HRA), Supplemental Insurance, Holiday Pay, Healthy Workplace Act Sick Leave (HWA), 401K, Vacation Leave, and Company Vehicle"*/}
            {/*/>*/}

            <JobPosition
                title="Welder/Fabricator"
                icon={<FaTools />}
                summary="A Welder/Fabricator uses machines and hand tools to make components for larger products, such as construction equipment and other machines. They read blueprints and schematics, align components, and use hand tools or machines to complete the assembly process."
                qualifications={[
                    "Ability to read and interpret blueprints, layout plans, technical drawings, schematics, and machine instructions",
                    "Proven ability to work collaboratively as part of a team",
                    "Excellent analytical and problem-solving skills",
                    "Ability to follow written and verbal instructions accurately",
                    "Knowledge and experience with various welding and fabrication processes, including MIG and TIG welding, plasma cutting, torch cutting, band saws, and chop saws",
                    "Ability to establish priorities, work independently, and achieve objectives with minimal supervision",
                    "Ability to work effectively in a fast-paced environment",
                    "Ability to occasionally lift up to 60 pounds",
                    "Two (2) years of technical training or equivalent work experience",
                    "At least one (1) year of related mechanical experience working with hydraulics, conveyors, and other mechanical applications"
                ]}
                responsibilities={[
                    "Develop layouts and plan the sequence of operations using knowledge of trigonometry, geometry, electrical systems, and mechanical functions",
                    "Account for material thickness, machine and welding shrinkage, and the physical properties of metals",
                    "Locate and mark bending and cutting lines on workpieces",
                    "Set up and operate fabrication equipment, including rolls, shears, flame cutters, metal brakes, and drill presses",
                    "Design and construct templates and fixtures",
                    "Verify that workpieces meet specifications using squares, rulers, measuring tapes, micrometers, and calipers",
                    "Fabricate and assemble various components using different types of materials",
                    "Set up and operate machine tools commonly used in fabrication shops, including radial drill presses, welding equipment, and grinders",
                    "Maintain a clean, organized, and safe work environment"
                ]}
                conditionalOffer={true}
                jobType="Full-time"
                compensation="Based on experience"
                benefits="Medical, Dental and Vision Insurance, HRA, Supplemental Insurance, Vacation, Holiday Pay, HWA and 401K"
            />

            <JobPosition
                title="Crew Foreman"
                icon={<FaHardHat />}
                summary="San Bar Construction Corp. is hiring a Crew Foreman to supervise and coordinate highway construction crews working on guardrail, sign installation, and striping. The foreman delegates tasks, trains crew members, and keeps work progressing safely and on schedule."
                qualifications={[
                    "5+ years of experience in highway construction",
                    "2–4 years of professional experience as a lead, foreman, or supervisor",
                    "Good written and verbal communication skills",
                    "Ability to perform heavy physical work and lift heavy objects",
                    "Ability to operate hydraulic jackhammers and other heavy equipment",
                    "Ability to work outdoors in changing weather conditions",
                    "Good understanding of the construction industry",
                    "Valid driver's license"
                ]}
                responsibilities={[
                    "Coordinate daily tasks according to project plans and adjust for weather and staffing",
                    "Delegate responsibilities and projects to crew members and contractors",
                    "Review specifications and plan construction procedures",
                    "Lead by example and train crew members in required procedures and work methods",
                    "Plan work schedules to maximize production while maintaining high performance standards",
                    "Ensure equipment is operated and transported safely",
                    "Monitor progress and work with crew members to complete projects",
                    "Maintain accurate records and submit required documentation on time",
                    "Perform other duties as assigned"
                ]}
                conditionalOffer={true}
                jobType="Full-time"
                compensation="Based on experience"
                benefits="Medical, Dental and Vision Insurance, HRA, Supplemental Insurance, Holiday Pay, HWA, 401K, Vacation"
            />

            <JobPosition
                title="Diesel Technician / Mechanic"
                icon={<FaTools/>}
                summary="San Bar Construction Corporation is currently recruiting to fill the position of Diesel Technician / Mechanic. The primary duties include diagnosis, repair, and maintenance of primarily diesel-powered vehicles, equipment, light-duty trucks, and heavy-duty trucks. San Bar Construction repairs, rebuilds, and manufactures specialized equipment for highway striping, guardrail, rumble strip, and ultra-high-pressure water blasting in a large climate-controlled mechanic shop."
                qualifications={[
                    "Minimum of 5 years automotive/diesel mechanic experience",
                    "Valid driver license required; CDL license is a plus but not required",
                    "Proficiency with maintenance and repair tools",
                    "Strong attention to detail",
                    "Ability to meet all company, government, and equipment-related safety requirements",
                    "Ability to communicate effectively with operators, supervisors, and co-workers",
                    "Physically fit and able to lift up to 60 pounds",
                    "Capable of climbing, kneeling, twisting, and bending as required to complete necessary repairs"
                ]}
                responsibilities={[
                    "Perform inspections, diagnosis, troubleshooting, maintenance, and repair of highway safety construction vehicles and equipment",
                    "Analyze diagnostic test results",
                    "Service vehicles and equipment as required to ensure safe and proper operation",
                    "Operate equipment such as forklifts, skid loaders, stationary and portable air compressors, brooms, boom trucks, and other industry-related equipment",
                    "Diagnose and repair a wide variety of mechanical and electrical equipment",
                    "Read and understand specifications, schematics, and manuals",
                    "Ensure cleanliness of the shop"
                ]}
                jobType="Full-time"
                compensation="Dependent on Experience"
                benefits="Medical, Dental and Vision Insurance, HRA, Supplemental Insurance, Holiday Pay, HWA, 401K, Vacation"
            />


            <JobPosition
                title="CDL Driver"
                icon={<FaTruck/>}
                summary="The CDL Driver will load, transport, and unload materials to and from work sites, operating various equipment safely, and performing basic maintenance."
                qualifications={[
                    "Possess a valid Class A or B CDL License",
                    "Excellent driving record",
                    "1-2 years of road construction experience preferred",
                    "Safety and detail-oriented",
                    "Experience operating construction equipment",
                    "Ability to lift up to 75 lbs. for extended periods",
                    "Flexible and adaptable to change",
                ]}
                responsibilities={[
                    "Transport materials, equipment, and vehicles to job sites",
                    "Perform pre-trip and post-trip inspections",
                    "Load and manually lift materials",
                    "Keep vehicles and job sites clean",
                    "Perform basic repairs as needed",
                ]}
                jobType="Full-time"
                compensation="Dependent on Project"
                benefits="Medical, Dental and Vision Insurance, Health Reimbursement, Supplemental Insurance, Holiday Pay, HWA, 401K"
            />
            {/*<JobPosition*/}
            {/*    title="Warehouse Laborer"*/}
            {/*    icon={<FaWarehouse />}*/}
            {/*    summary="San Bar Construction Corp. is hiring a full-time Warehouse Laborer to receive and process incoming stock, materials, and equipment, verify documentation, load and unload vehicles, and prepare orders for delivery or shipment."*/}
            {/*    qualifications={[*/}
            {/*        "Regularly lift or move objects 10 to 50 lbs.",*/}
            {/*        "Occasionally lift or move objects weighing more than 100 lbs. using provided equipment",*/}
            {/*        "Frequently required to stand, walk, stoop, kneel, crouch, or crawl",*/}
            {/*        "Occasionally required to sit, climb, or balance",*/}
            {/*        "Dependable and reliable",*/}
            {/*        "Good driving record",*/}
            {/*        "Team player with the ability to work independently",*/}
            {/*        "Following a conditional offer, employment is contingent on passing a pre-employment drug test and completion of a satisfactory background check",*/}
            {/*        "San Bar Construction Corp. is an Equal Opportunity Employer and encourages diversity in the workforce"*/}
            {/*    ]}*/}
            {/*    responsibilities={[*/}
            {/*        "Receive and process incoming stock, materials, or equipment by verifying proper documentation",*/}
            {/*        "Load and unload vehicles, utilizing a forklift as required",*/}
            {/*        "Pick and fill orders from stock, pack orders, and prepare shipments",*/}
            {/*        "Prepare orders by processing requests and supply orders, pulling materials, packing boxes, and placing orders in the delivery area",*/}
            {/*        "Load and secure merchandise for transportation",*/}
            {/*        "Unload trucks and check in merchandise",*/}
            {/*        "Verify bill-of-lading and file documentation appropriately",*/}
            {/*        "Sort and place materials in designated areas",*/}
            {/*        "Maintain a safe, clean, and organized warehouse environment, including cleaning, sweeping, and mopping as needed",*/}
            {/*        "Wear proper safety equipment and follow all safety requirements",*/}
            {/*        "Deliver orders to customers when necessary",*/}
            {/*        "Perform other duties as assigned"*/}
            {/*    ]}*/}
            {/*    jobType="Full-time"*/}
            {/*    compensation="$15.00 per hour"*/}
            {/*    benefits="Medical, Dental and Vision Insurance, HRA, Supplemental Insurance, Holiday Pay, HWA, 401K"*/}
            {/*/>*/}

            <JobPosition
                title="Field Technician / Laborer"
                icon={<FaTools/>}
                summary="The Field Technician/Laborer will work on preparing and executing projects professionally, including loading and unloading materials, operating equipment, and basic maintenance."
                qualifications={[
                    "1-2 years of road construction experience preferred",
                    "Possess a CDL preferred",
                    "Experience operating construction equipment",
                    "Ability to travel 100% of the time",
                    "Ability to lift up to 75 lbs. for extended periods",
                    "Flexible and adaptable to change",
                ]}
                responsibilities={[
                    "Transport materials and equipment to job sites",
                    "Perform maintenance of equipment",
                    "Safely operate tools and machinery",
                    "Maintain cleanliness of job sites",
                    "Read and execute plans for layout marks",
                ]}
                jobType="Full-time"
                compensation="Dependent on Project"
                benefits="Medical, Dental and Vision Insurance, Health Reimbursement, Supplemental Insurance, Holiday Pay, HWA, 401K"
            />
        </section>
    );
}