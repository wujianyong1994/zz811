'use client'

import { title } from "@/components/primitives";
import {Button} from "@heroui/button";
import { useState } from "react";

import RedeemDrawer from "@/components/redeemDrawer";

import { useSearchParams, useRouter } from 'next/navigation';


import Image from 'next/image'


const initList = [{
  name:'Oolong Tea(0%)',
  quantity: 8,
  used:0,
},{
  name:'Electric Blue Razz(2%)',
  quantity: 18,
  used:0,
}
]

// 扫码页面
export default function ScanPage() {
  const [isOpen, setIsOpen] = useState(false);
  const searchParams = useSearchParams();
  const isDisabled = searchParams.get('disabled') === 'true';
  const router = useRouter(); // 初始化 router

  const [list, setList] = useState(initList) 
  const unUsedList = list.filter(item => item.quantity>0);
  const usedList = list.filter(item => item.used>0);

  const redeem = (type: string) => {
    console.log(type)
    setIsOpen(true)
  }


  const onOpenChange = (open: boolean) => {
    setIsOpen(open);
  };

  const requestRedeem = () => {
    // 模拟请求 消耗库存
    if (list.length>0) {
      // const tempList = [...list]
      setList(list.map(item => {
        let quantity = item.quantity;
        if (quantity <= 0) {
          return item
        }
        return {
          ...item,
          quantity: item.quantity - 1 ,
          used: item.used + 1,
        }
      }))
    }
  }

  const gotoRecordsPage = () => {
    router.push('/records'); // 跳转到 records 
  }

  return (
    <div className="pt-[84px] px-[52px]">
      {/* <h1 className={title()}>scan 111</h1> */}
      <div className="flex text-white h-[80px] justify-center text-[36px] items-center relative">
        Convertible Items
        <div className="w-[48px] h-[48px] absolute right-0">
          <img src="/close.svg" alt="close" />
        </div>
      </div>

      <div className="mt-[48px] border-[2px] border-[#2D2D2D] p-[32px] rounded-[24px] gap-[28px] flex flex-col">
        {
          isDisabled && <div className="flex flex-col items-center bg-[#171717] rounded-[24px] p-[20px]">
            <img src='/disableImg.png' className="w-[180px] h-[154px]" />
            <div>The voucher has expired.</div>
          </div>

        }
        { !isDisabled && <>
          {
            unUsedList && unUsedList.map(item => <div key={`unused${item.name}`} className="flex items-center justify-between text-[#F3F2F2]">
              <div className="bg-[#262626] rounded-full h-[82px] flex-1 px-[32px] flex items-center text-[24px]">{item.name}</div>
              <div className="bg-[#262626] rounded-full h-[82px] w-[82px] flex items-center justify-center font-semibold text-[32px]">×{item.quantity}</div>
            </div>)
          }
          {
            usedList && usedList.map(item => <div key={`used${item.name}`} className="flex items-center justify-between text-[#F3F2F2]">
              <div className="bg-[#262626] rounded-full h-[82px] flex-1 px-[32px] flex items-center text-[24px]">{item.name} ×{item.used}</div>
              <div className="bg-[#262626] rounded-full h-[82px] w-[82px] flex items-center justify-center font-semibold text-[32px]">
                <img src='/used.svg' className="w-[31px] h-[31px]" alt="" />
              </div>
            </div>)
          }
          

          {/* <div className="flex items-center justify-between text-[#F3F2F2]">
            <div className="bg-[#262626] rounded-full h-[82px] flex-1 px-[32px] flex items-center text-[24px]">Oolong Tea (0%)</div>
            <div className="bg-[#262626] rounded-full h-[82px] w-[82px] flex items-center justify-center font-semibold text-[32px]">×8</div>
          </div>
          <div className="flex items-center justify-between text-[#F3F2F2]">
            <div className="bg-[#262626] rounded-full h-[82px] flex-1 px-[32px] flex items-center text-[24px]">Electric Blue Razz (2%)</div>
            <div className="bg-[#262626] rounded-full h-[82px] w-[82px] flex items-center justify-center font-semibold text-[32px]">×18</div>
          </div> */}
        </>
        }
        <div className="text-[24px] flex flex-col gap-[20px]">
          <div className="flex justify-between">
            <span className="text-[#5F5F5F]">Wallet Address</span>
            <div className="flex items-center" onClick={gotoRecordsPage}>
              <div className="text-[#F3F2F2]">0x8dea...9Fec</div>
              <img src="/history.svg" className="w-[32px] h-[32px] ml-[3px]" />
            </div>
          </div>
          <div className="flex justify-between">
            <span className="text-[#5F5F5F]">Order Number</span>
            <span className="text-[#F3F2F2]">202504211136</span>
          </div>
        </div>
      </div>

      <div className="mt-[48px] flex flex-col w-full gap-[36px]">
        <div className="flex justify-between items-center text-[#F3F2F2] w-full">
          <div className="flex items-center">
            <img src="/pods1.png" className="w-[100px] h-[100px] mr-[8px]" />
            <div>
              <div className="text-[28px]">Smart Pods</div>
              <div className="text-[22px]">
                <img src="/box.svg" className="w-[20px] h-[20px] mr-[4px] inline" />
                <span className="text-[#747474]">Inventory:</span> 100</div>
            </div>
          </div>
          <div><Button isDisabled={isDisabled} className="bg-[#FF4C33] text-[#FFFFFF] text-[24px]" radius="full"  onPress={() => redeem('pods')}>Redeem</Button></div>
        </div>

        <div className="flex justify-between items-center text-[#F3F2F2] w-full">
          <div className="flex items-center">
            <img src="/vape.png" className="w-[100px] h-[100px] mr-[8px]" />
            <div>
              <div className="text-[28px]">Gen2 Vapes</div>
              <div className="text-[22px]">
                <img src="/box.svg" className="w-[20px] h-[20px] mr-[4px] inline" />
                <span className="text-[#747474]">Inventory:</span> 100</div>
            </div>
          </div>
          <div><Button isDisabled={isDisabled} className="bg-[#FF4C33] text-[#FFFFFF] text-[24px]" radius="full"  onPress={() => redeem('pods')}>Redeem</Button></div>
        </div>
      </div>

      <RedeemDrawer isOpen={isOpen} onOpenChange={onOpenChange} requestRedeem={requestRedeem} />
    </div>
  );
}
