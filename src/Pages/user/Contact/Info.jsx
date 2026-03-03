import React from "react";

const Info = () => {
  return (
    <div className="flex flex-col justify-center text-[13px] w-1/2 gap-">
      <div className="p-2">
        <h1 className="text-2xl">Informations</h1>
        <p className="text-[var(--WarmTaupe)]">
          Please feel free to contact us with any questions or special requests.
          Our team will be happy to assist you.
        </p>
      </div>
      <div className="mt-5 flex flex-col gap-5">
        <div className="border rounded-md p-4 border-[#544A40] bg-[#1a1612]">
          <h1 className="text-[18px]">Adress</h1>
          <p className="text-[var(--WarmTaupe)]">
            42 Avenue des Champs-Élysées 75008 Paris, France
          </p>
        </div>
        <div className="border rounded-md p-4 border-[#544A40] bg-[#1a1612]">
          <h1 className="text-[18px]">Phone number</h1>
          <p className="text-[var(--WarmTaupe)]">+33 1 42 56 78 90</p>
        </div>
        <div className="border rounded-md p-4 border-[#544A40] bg-[#1a1612]">
          <h1 className="text-[18px]">Email</h1>
          <p className="text-[var(--WarmTaupe)]">contact@letoiledor.fr</p>
        </div>
        <div className="border rounded-md p-4 border-[#544A40] bg-[#1a1612]">
          <h1 className="text-[18px]">Opening Hours</h1>
          <p className="text-[var(--WarmTaupe)]">
            Tuesday - Saturday: 12:00 PM - 2:30 PM | 7:00 PM - 10:30 PM
          </p>
          <p className="text-[var(--WarmTaupe)]">Sunday - Monday: Closed</p>
        </div>
      </div>
    </div>
  );
};

export default Info;
