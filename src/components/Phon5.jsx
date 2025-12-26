import { t } from 'i18next'
import React from 'react'
import { useTranslation } from "react-i18next";

export default function Phon5() {
    const { t, i18n } = useTranslation();
    return (
        <div>
            <div
                className="w-full h-[600px] bg-cover bg-center flex items-center justify-center text-white"
                style={{
                    backgroundImage: "url('src/assets/Rectangle 47.png')",
                }}
            >
                <div className="flex flex-col items-center justify-center text-center px-4">
                    <h1 className="text-[48px] font-bold mb-4">
                        {t("download_title")}
                    </h1>

                    <p className="text-[20px] font-normal mb-10 max-w-[720px]">
                        {t("download_subtitle")}
                    </p>

                    <div className="flex gap-6">
                        <button className="bg-[#FA4A0C] px-12 py-4 rounded-full text-lg font-semibold">
                            {t("playstore7")}
                        </button>

                        <button className="border border-white px-12 py-4 rounded-full text-lg font-semibold">
                            {t("appstore8")}
                        </button>
                    </div>
                </div>
            </div>

        </div>
    )
}
