import {
  University,
  Hotel,
  Check,
  BanknoteArrowUp,
  LoaderCircle,
  CircleUser,
} from "lucide-react";
import { useLocationName } from "../hooks/LocationContext";
import Category from "../misc/CategoryNav";
import { useEffect, useState } from "react";
import { useQuery } from "@apollo/client/react";
import { GET_LOCATIONS } from "../graphql/queries";
import Accomodations from "../components/Locations/Accomodations/Accomodations";

const PaymentPage = () => {
  const { setLocation } = useLocationName();
  const [Icon, label] = Category["/payments"];
  const [selectedCategoryLocation, setSelectedCategoryLocation] =
    useState(null);
  useEffect(() => {
    setLocation({
      name: label,
      icon: <Icon />,
    });
    return () => setLocation({ name: "", icon: null });
  }, [setLocation]);
  const { data: locationsData, loading: locationLoading } =
    useQuery(GET_LOCATIONS);
  console.log(locationsData);
  return (
    <>
      <section className="pt-20 p-4 flex flex-col flex-wrap">
        <article>
          <nav>
            <ul className="flex flex-wrap gap-4 justify-center">
              <li className="relative bg-white w-42 rounded-full p-2 text-center shadow border-1 border-blue-300">
                <figure className="flex justify-center gap-2">
                  <Hotel className="absolute left-3" />
                  <figcaption>Akademik</figcaption>
                </figure>
              </li>
              <li className="relative bg-white w-42 rounded-full p-2 text-center shadow">
                <figure className="flex justify-center gap-2">
                  <University className="absolute left-3" />
                  <figcaption>Uniwersytet</figcaption>
                </figure>
              </li>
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
            <Accomodations />
          </article>
        </section>
      </section>
    </>
  );
};

export default PaymentPage;
