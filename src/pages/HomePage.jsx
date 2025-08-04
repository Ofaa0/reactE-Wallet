import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { AiOutlineClose } from "react-icons/ai";
import { usersInSystem } from "../store/store";

export default function HomePage() {
  const { users } = usersInSystem();
  const [currentUserLogged] = useState(
    JSON.parse(localStorage.getItem("currentUser"))
  );
  const [action, setAction] = useState(null);
  const [balance, setBalance] = useState(
    JSON.parse(localStorage.getItem(currentUserLogged.name)) || 0
  );
  const [isOpen, setIsOpen] = useState(false);
  const [trans, setTrans] = useState(
    JSON.parse(localStorage.getItem(currentUserLogged.email)) || []
  );
  const amountInp = useRef();
  const openModal = () => {
    setIsOpen(!isOpen);
  };
  const closeModal = () => {
    setIsOpen(!isOpen);
  };
  const depos = () => {
    const deposObj = {
      currentUserEmail: currentUserLogged.email,
      before: balance,
      amount: +amountInp.current.value,
      after: balance + +amountInp.current.value,
      action: "Deposit",
    };
    setBalance(deposObj.after);
    setTrans([...trans, deposObj]);
    localStorage.setItem(
      currentUserLogged.name,
      JSON.stringify(balance + +amountInp.current.value)
    );
    localStorage.setItem(
      currentUserLogged.email,
      JSON.stringify([...trans, deposObj])
    );
  };
  const withd = () => {
    if (+amountInp.current.value <= balance) {
      const deposObj = {
        currentUserEmail: currentUserLogged.email,
        before: balance,
        amount: +amountInp.current.value,
        after: balance - +amountInp.current.value,
        action: "Withdraw",
      };
      setBalance(deposObj.after);
      setTrans([...trans, deposObj]);
      localStorage.setItem(
        currentUserLogged.name,
        JSON.stringify(balance - +amountInp.current.value)
      );
      localStorage.setItem(
        currentUserLogged.email,
        JSON.stringify([...trans, deposObj])
      );
    } else {
      toast.error("You can't do this");
    }
  };
  const takeAction = () => {
    action == "depos" ? depos() : withd();
  };
  return (
    <>
      <div className="flex justify-center w-full h-[100vh]">
        <div className="container">
          <h1 className="text-gray-800 text-4xl mb-4">
            Your Current Balance Is : {balance} EGY
          </h1>
          <button
            onClick={() => {
              setAction("depos");
              openModal();
            }}
            className="btn btn-success rounded-2xl mr-3 mb-3 text-gray-800 font-bold"
          >
            Deposit
          </button>
          <button
            onClick={() => {
              setAction("withd");
              openModal();
            }}
            className="btn btn-error rounded-2xl mr-3 mb-3 text-gray-800 font-bold"
          >
            Withdraw
          </button>
          <table className="table bg-gray-900">
            <thead>
              <tr>
                <th>#</th>
                <th>Balance Before</th>
                <th>Amount</th>
                <th>Balance After</th>
                <th>Proccess</th>
              </tr>
            </thead>
            <tbody>
              {trans.map((el, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{el.before}</td>
                  <td>{el.amount}</td>
                  <td>{el.after}</td>
                  <td>{el.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div
            onClick={closeModal}
            className={`madalAmount bg-black/33 w-full h-[100vh] fixed top-0 left-0 ${
              isOpen ? "flex" : "hidden"
            } justify-center items-center`}
          >
            <div
              onClick={(event) => {
                event.stopPropagation();
              }}
              className="bg-white shadow-2xl rounded-2xl p-3 w-full md:w-[90%] lg:w-[30%] relative"
            >
              <AiOutlineClose
                onClick={closeModal}
                className="absolute top-[15px] right-[10px] text-gray-800 cursor-pointer"
              />
              <h1 className="text-gray-800 mb-2">Enter your amount :</h1>
              <input
                ref={amountInp}
                type="text"
                placeholder="100 EGY"
                className="input input-info text-white w-full mb-2"
              />
              <button
                onClick={() => {
                  takeAction();
                  closeModal();
                  amountInp.current.value = "";
                }}
                className="btn btn-success w-full text-2xl"
              >
                Enter
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
