import React from "react";

const Card = (props) => {
    console.log(props)
  return (
    <>
      <div className="w-[320px] h-[50vh] rounded-[40px] bg-gray-950 shadow-2xl  overflow-hidden">
        {/* Header */}
        <div className="relative h-38  p-3">
          <div className="h-full w-full  rounded-4xl overflow-hidden">
            <img
              src={props.cover}
              alt="cover"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Profile Image */}
          <img
            src={props.avatar}
            alt="profile"
            className="absolute -bottom-5 left-6 h-20 w-20 rounded-full border-2 border-white object-cover"
          />

          {/* Badge */}
          <span className="absolute -bottom-2 right-7 rounded-full bg-gray-50  px-5 py-2.5 text-sm font-semibold shadow-md">
            ✨ {props.badge}
          </span>
        </div>

        {/* Body */}
        <div className="pt-12 px-5 pb-6 text-start">
          <h3 className="text-lg font-semibold text-gray-200">{props.name}</h3>
          <p className="text-sm text-gray-300">{props.role}</p>

          {/* Stats */}
          <div className="mt-5 flex justify-between text-sm">
            <div className="flex flex-col items-center">
              <span className="text-base font-semibold  text-gray-400">
                ⭐ {props.rating}
              </span>
              <span className="text-gray-400">Rating</span>
            </div>

            <div className="flex flex-col items-center">
              <span className="text-base font-semibold text-gray-400">
                🚩 {props.price}
              </span>
              <span className="text-gray-400">Hours</span>
            </div>

            <div className="flex flex-col items-center">
              <span className="text-base font-semibold  text-gray-400">
                🟣 {props.duration}
              </span>
              <span className="text-gray-400">Month</span>
            </div>
          </div>

          {/* Button */}
          <button className="mt-6 w-full rounded-3xl bg-blue-500 text-white py-3 text-sm font-semibold transition hover:text-black hover:bg-blue-200">
            Get In Touch
          </button>
        </div>
      </div>
    </>
  );
};

export default Card;
