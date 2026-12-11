import {
  University as UniversityIcon,
  Hotel,
  Check,
  BanknoteArrowUp,
  LoaderCircle,
  CircleUser,
} from "lucide-react";
import { useLocationName } from "../hooks/LocationContext";
import Category from "../misc/CategoryNav";
import { useEffect, useState } from "react";
import Accomodations from "../components/Locations/Accomodations/Accomodations";
import University from "../components/Locations/University/University";

const PaymentPage = () => {
  const { setLocation } = useLocationName();
  const [Icon, label] = Category["/payments"];
  const [selectedCategoryLocation, setSelectedCategoryLocation] =
    useState("Akademik");
  useEffect(() => {
    setLocation({
      name: label,
      icon: <Icon />,
    });
    return () => setLocation({ name: "", icon: null });
  }, [setLocation]);
  return (
    <>
      <section className="pt-20 p-4 flex flex-col flex-wrap">
        <article>
          <nav>
            <ul className="flex flex-wrap gap-4 justify-center">
              <button className="relative bg-white w-42 rounded-full p-2 text-center shadow border-1 border-blue-300">
                <Hotel className="absolute top-2 left-3" />
                <p>Akademik</p>
              </button>
              <button className="relative bg-white w-42 rounded-full p-2 text-center shadow border-1 border-blue-300">
                <UniversityIcon className="absolute top-2 left-3" />
                <p>Uniwersytet</p>
              </button>
            </ul>
          </nav>
        </article>
        <article className="flex gap-3 justify-center text-center">
          <div className="translate-y-5 rounded bg-white w-30 shadow p-2">
            Opłaty
          </div>
          <div className="translate-y-5 rounded bg-white w-30 shadow p-2">
            Historia
          </div>
        </article>
        <section className="flex translate-y-10 md:ms-15 md:me-15 ">
          <article className="relative flex flex-col gap-5 w-full">
            {selectedCategoryLocation === "Akademik" && <Accomodations />}
            {selectedCategoryLocation === "Uniwersytet" && <University />}
          </article>
        </section>
      </section>
    </>
  );
};

export default PaymentPage;
