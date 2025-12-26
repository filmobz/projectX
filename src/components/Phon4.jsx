import { t } from 'i18next'
import React from 'react'
import { useTranslation } from "react-i18next";

export default function Phon4() {
    const { t, i18n } = useTranslation();
    return (
        <div>
            <div className='px-20'>
                <div className='flex justify-between items-center'>
                    <div className=''>
                        <img className='pt-20 ' src="src\assets\Rectangle.png" alt="" />
                    </div>
                    <div className='flex flex-col gap-7'>
                    <p className='text-2xl font-bold text-[#FA4A0C]'>{t("label7")}</p>
                        <h1 className='text-5xl font-bold text-[#252B42] w-[620px]'>{t("title5")}</h1>
                        <p className='text-2xl font-medium text-[#737373] w-[467px]'>{t("description6")}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
