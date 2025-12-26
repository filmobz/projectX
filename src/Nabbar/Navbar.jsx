// import React from 'react'
// import { t } from 'i18next'
// import { useTranslation } from 'react-i18next'
// import i18next from 'i18next';



// export default function Navbar() {


//   const { t, i18n } = useTranslation();
//   const onChange = (Lng) => {
//     console.log(Lng);
    
//     i18n.changeLanguage(Lng);
//   }


//   return (
//     <div className='py-'>
//       <div className='flex justify-between'>
//         <h1>LOGO</h1>
//         <div className='flex gap-5'>
//           <p>{t("home")}</p>
//           <p>{t("classification")}</p>
//           <p>{t("contact")}</p>
//         </div>

//         <div>
//           <select name="id" id="language">
//             <option value="">Language</option>
//             <option onClick={() => onChange("uz")} value="uz">Uzbek</option>
//             <option onClick={() => onChange("eng")}  value="eng">English</option>
//           </select>
//         </div>

//       </div>
//     </div>
//   )
// }


import React from "react";
import { useTranslation } from "react-i18next";

export default function Navbar() {
  const { t, i18n } = useTranslation();

  const onChange = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <div className="py-5 px-20 ">
      <div className="flex justify-between align-middle text-center items-center ">
        <img className="w-auto h-auto" src="src\assets\Group 3.png" alt="" />

        <div className="flex gap-5">
          <p>{t("home")}</p>
          <p>{t("classification")}</p>
          <p>{t("contact")}</p>
        </div>

        <select onChange={onChange} defaultValue="">
          <option value="" disabled>Language</option>
          <option value="uz">Uzbek</option>
          <option value="en">English</option>
        </select>
      </div>
    </div>
  );
}

