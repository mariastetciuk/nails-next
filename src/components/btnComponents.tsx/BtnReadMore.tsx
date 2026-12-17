"use client";

import { useState } from "react";

type BtnReadMoreProps = {
  description: string[]
  readMorebtn: string
}

const BtnReadMore = ({ description, readMorebtn }: BtnReadMoreProps) => {
  const [readMore, setReadMore] = useState(false);

  return (
    <>
      {!readMore && (
        <button
          className="mb-5 block mx-auto cursor-pointer border-b border-b-red  md:hidden"
          type="button"
          onClick={() => {
            setReadMore((prev) => !prev);
          }}
        >
          {`${readMorebtn}...`}
        </button>
      )}
      <div className={`${readMore ? "" : "hidden"} md:block`}>
        <p className="mb-5 text-justify indent-4">
          {description[1]}
        </p>
        <p className="mb-5 text-justify indent-4">
         {description[2]}
        </p>
      </div>
    </>
  );
};

export default BtnReadMore;
