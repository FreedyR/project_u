import { BanknoteArrowUp, LoaderCircle, Check } from "lucide-react";
import { useQuery } from "@apollo/client/react";
import { GET_ACCOMODATIONS } from "../../../graphql/queries";
import { useState } from "react";

const Accomodations = ({ accomodations }) => {
  const [status, setStatus] = useState("Opłać");
  const [statusCode, setStatusCode] = useState(0);
  const statusIcon = {
    0: <BanknoteArrowUp />,
    1: <LoaderCircle className="text-[orange]" />,
    2: <Check className="text-[green]" />,
  };
  const handlePayment = async () => {
    await setStatus("Rozliczanie płatności");
    setStatusCode(1);
    setTimeout(async () => {
      await setStatus("Rozliczono");
      setStatusCode(2);
    }, 1000);
  };
  const { data: accomodationsData, loading: accomodationsLoading } =
    useQuery(GET_ACCOMODATIONS);
  return (
    <>
      {accomodationsData &&
        accomodationsData.accomodations.map((accomodation) => (
          <section
            key={accomodation._id}
            className={`border-1 border-solid border-gray-300 flex bg-white rounded-[0.3rem] p-4 ${statusCode === 1 ? "border-orange-500" : statusCode === 2 ? "border-green-500" : ""}`}
          >
            <div className="flex-1">
              <p>{accomodation.name}</p>
              <p>{accomodation.street}</p>
            </div>
            <div className="flex flex-1 items-center ms-auto me-auto translate-x-[-3.1rem]">
              {/* <p>{accomodation.status?.date}</p> */}
              <p>12.02.2026</p>
            </div>
            <button
              onClick={handlePayment}
              disabled={statusCode === 2}
              className="flex gap-2 items-center"
            >
              {statusIcon[statusCode]}
              {status}
            </button>
          </section>
        ))}
    </>
  );
};
export default Accomodations;
