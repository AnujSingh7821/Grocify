import React from "react";
import Headings from "../Headings/Headings";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import Customer1 from "../../assets/customer1.jpg";
import Customer2 from "../../assets/customer2.jpg";
import Customer3 from "../../assets/customer3.jpg";
import Customer4 from "../../assets/customer4.jpg";
import Customer5 from "../../assets/customer5.jpg";
import 'swiper/css';
import 'swiper/css/navigation';
import { FaStar } from "react-icons/fa";

function Testimonials() {
  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20 ">
        <Headings highlight="Customers" heading="Saying" />
        <div className="flex justify-end mt-5 py-5 gap-x-3">
          <button className="custom-prev text-2xl text-zinc-800 rounded-lg w-11 h-11 flex justify-center items-center bg-zinc-100 hover:bg-linear-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white cursor-pointer">
            <IoIosArrowBack />
          </button>
          <button className="custom-next text-2xl text-zinc-800 rounded-lg w-11 h-11 flex justify-center items-center bg-zinc-100 hover:bg-linear-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white cursor-pointer">
            <IoIosArrowForward />
          </button>
        </div>

        <Swiper 
        navigation={{
          nextEl: ".custom-next",
          prevEl : ".custom-prev"
        }} 
        loop={true}
        breakpoints={{
          640:{slidesPerView:1,spaceBetween:20,},
          768:{slidesPerView:2,spaceBetween:20,},
          1024:{slidesPerView:3,spaceBetween:20,},
        }}
        modules={[Navigation]} className="mySwiper">
          {reviews.map((item) => {
            return (
              <SwiperSlide className="bg-zinc-100 rounded-xl p-8">
                <div className="flex gap-5 items-center">
                  <div className="w-16 h-16 rounded-full outline-2 outline-orange-500 outline-offset-4 overflow-hidden">
                    <img src={item.image} className="h-full w-full"></img>
                  </div>
                  <div>
                    <h5 className="text-xl- font-bold">{item.name}</h5>
                    <p className="text-zinc-600">{item.profession}</p>
                    <span className="flex text-yellow-400 mt-3 text-xl gap-1">{
                      Array.from({length : item.rating} , (_,index)=>(
                        <FaStar />
                      ))
                    }</span>
                  </div>
                </div>
                <div className="mt-10 min-h-[34vh]">
                  <p className="text-zinc-600">
                    {item.para}
                  </p>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
}

export default Testimonials;

const reviews = [
  {
    id: 1,
    name: "Akansha Chaudhary",
    profession: "Food Bloger",
    rating: 3,
    para: "Had an amazing experience celebrating our parents’ 50th wedding anniversary at Hotel Highway King (Bagru). Everything—from the food to the ambience—was top-notch. The staff was warm, welcoming, and very supportive throughout the event. Our guests were extremely happy with their stay and comfort. Thank you for your wonderful hospitality and for helping us create beautiful memories. Would definitely recommend this place for special occasions!",
    image: Customer1,
  },
  {
    id: 2,
    name: "Shivani Maskara",
    profession: "Model",
    rating: 4,
    para: "Hotel Highway King in Bagru (Jaipur) feels like a mini‑oasis on the Jaipur‑Ajmer NH‑8. It offers free, guarded parking and a huge open‑seating restaurant where the veg menu shines – fresh paneer, tasty bhaji and a decent ice‑cream. Rooms …",
    image: Customer2,
  },
  {
    id: 3,
    name: "Arun Chauhan",
    profession: "Web-Developer",
    rating: 2,
    para: "Hotel Highway King Bagru is a nice place on Jaipur Ajmer Highway. It is well known for its flavorful, well-presented, and fresh dishes served hot, highlighting quick service and good value for money with generous portions, making it a highly recommended stop for authentic tastes on the highway.  The service is fast with  courteous staff with prompt service.",
    image: Customer3,
  },
  {
    id: 4,
    name: "Kunal Sharma",
    profession: "Cricketer",
    rating: 5,
    para: "The hotel is vakue for money.Rooms are very neet and clean with all the modern aminities.Location is right on the jaipur ajmer highway with lots of parking space.Restaurant is good in taste and 24 hrs open.Good choice for people travelling on this route.Very good for the people whose childrens are there in Manipal University Jaipur..",
    image: Customer4,
  },
  {
    id: 5,
    name: "Rachna Dave",
    profession: "House-Wife",
    rating: 3,
    para: "The food tastes amazing. The services are very good. The parking is safe. The atmosphere is pleasant, there is a moonlight refresh corner. You can also do some shopping. Activities for children like bubble bursting, children car ride and other",
    image: Customer5,
  },
];
