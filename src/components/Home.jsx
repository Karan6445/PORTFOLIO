import React from "react";

import pic from "../../public/picture.jpg";

import { AiFillLinkedin } from "react-icons/ai";
import { FaGithub } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { SiGeeksforgeeks } from "react-icons/si";

import { SiMongodb } from "react-icons/si";
import { SiExpress } from "react-icons/si";
import { FaReact } from "react-icons/fa";
import { FaNodeJs } from "react-icons/fa6";

import { ReactTyped } from "react-typed";

function Home() {
  return (
    <>
      <div
      name="Home"
      className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-20">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/2 mt-12 md:mt-24 space-y-2 order-2 md:order-1">
            <span className="text-xl">Welcome In My Feed</span>
            <div className="flex space-x-1  text-2xl md:text-4xl">
              <h1>Hello, I'm a</h1>
              {/* <span className="text-yellow-500 font-bold">Developer</span> */}
              <ReactTyped
                className="text-yellow-500 font-bold"
                strings={["Developer","Programmer", "Coder"]}
                typeSpeed={40}
                backSpeed={50}
                loop={true}
              />
            </div>
            <br />
            <p className="text-sm md:text-md text-justify">
              Currently , I am pursuing a Bachelor of Technology (B.TECH) in
              Computer Science and Engineering (CSE) at SANDIP UNIVERSITY in
              Nashik. I am currently in my FINAL year of the program. During my
              final year of studies, I maintained an average CGPA of 8.17,
              reflecting my dedication and commitment to my academic pursuits.
            </p>
            <br />
            {/* social media icons */}
            <div className="flex flex-col items-center md:flex-row justify-between space-y-6 md:space-y-0">
              <div className="space-y-2">
                <h1 className="font-bold text-center">Available on</h1>
                <ul className="flex space-x-5">
                  <li>
                    <a href="https://www.linkedin.com/in/pandit-karan/" target="_blank">
                    <AiFillLinkedin className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                  <li>
                    <a href="https://github.com/Karan6445" target="_blank">
                    <FaGithub className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                  <li>
                    <a href="https://leetcode.com/u/GLiaKDZRy1/" target="_blank">
                    <SiLeetcode className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                  <li>
                    <a href="https://www.geeksforgeeks.org/user/panditkaran6445/" target="_blank">
                    <SiGeeksforgeeks className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                </ul>
              </div>
              <div className="space-y-2">
                <h1 className="font-bold">Currently Working on</h1>
                <div className="flex space-x-5">
                  <SiMongodb className="text-xl md:text-2xl hover:scale-110 duration-200 rounded-full border-[1px]" />
                  <SiExpress className="text-xl md:text-2xl hover:scale-110 duration-200 rounded-full border-[1px]" />
                  <FaReact className="text-xl md:text-2xl hover:scale-110 duration-200 rounded-full border-[1px]" />
                  <FaNodeJs className="text-xl md:text-2xl hover:scale-110 duration-200 rounded-full border-[1px]" />
                </div>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 md:ml-48 md:mt-20 mt-8 order-1">
            <img src={pic} className="rounded-full md:w-[450px] md:h-[450px]" alt="" />
          </div>
        </div>
      </div>
      <hr />
    </>
  );
}

export default Home;
