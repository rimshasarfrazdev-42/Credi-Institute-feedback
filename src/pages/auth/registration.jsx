import React from 'react'

import SignUpForm from '../../components/auth/signUp/SignUpForm'

const Registration = () => {
  return (
   <div className="flex items-center justify-center min-h-screen px-4 lg:py-6">
      <div className="flex flex-col w-full gap-6 lg:flex-row">
        {/* Left Image */}
        <div className="w-full lg:w-[45%] rounded-[30px] overflow-hidden border bg-white">
          <img
            src="/doctors-img.svg"
            alt="Medical professionals"
            className="w-full h-full object-cover max-h-[2040px] hidden lg:block"
          />
        </div>

        {/* Right Form Card */}
        <div className="w-full lg:w-[55%] bg-white lg:border rounded-[30px] flex items-stretch">
          <div className="w-full lg:p-4">
            <div className="mb-6 text-center">
              <h2 className="text-2xl font-semibold sm:text-3xl text-secondary">
                Institution Registration
              </h2>
              <p className="max-w-md mx-auto mt-2 text-sm text-tertiary sm:text-base">
                Register your institution to access the CrediSync credential verification platform.
              </p>
            </div>

            {/*  Your form */}
            <SignUpForm />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Registration
