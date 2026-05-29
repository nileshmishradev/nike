import { statistics } from "../assets/frontend_assets/assets";
import { assets } from "../assets/frontend_assets/assets";

const Hero = () => {

  return (
    <section
      id='home'
      className='w-full flex xl:flex-row flex-col justify-center xl:gap-32 gap-10 max-container'
    >
      <div className='relative xl:w-2/5 flex flex-col justify-center items-start w-full max-xl:px-6 py-5 '>
        <p className='text-xl  text-blue-600'>
          Our Summer collections
        </p>

        <h1 className='mt-10  text-8xl max-sm:text-[72px] max-sm:leading-[82px] '>
          <span className='xl:bg-white xl:whitespace-nowrap relative z-2 pr-10'>
            Move Further With 
          </span>
          <br />
          <span className='text-blue-600 inline-block mt-3'>Nike</span> Today
        </h1>
        <p className=' text-slate-gray text-lg leading-8 mt-6 mb-10 sm:max-w-sm'>
          Experience innovation, comfort, and confidence with every step you take.
        </p>

        <button className='px-6 py-2 bg-blue-600 text-white rounded-full  text-lg hover:bg-blue-700 transition-all'>
          Shop Now
        </button>


        <div className='flex justify-start items-start flex-wrap w-full mt-20 gap-16'>
          {statistics.map((stat, index) => (
            <div key={index}>
              <p className='text-4xl  font-bold'>{stat.value}</p>
              <p className='leading-7  text-slate-gray'>
                {stat.label}
              </p>
            </div>
          ))}
        </div>


      </div>


      <div className='relative flex-1 flex justify-center  items-center  max-xl:py-15 bg-hero bg-cover bg-center'>
        <img
          src={assets.header}
          alt='shoes'
          width={610}
          height={502}
          className='object-contain relative z-2 rotate-[-30deg]'
        />
      </div>
    </section>
  );
};

export default Hero;