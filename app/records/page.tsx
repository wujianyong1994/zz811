'use client'

import { title } from "@/components/primitives";
import {Button} from "@heroui/button";
import { useState } from "react";

import RedeemDrawer from "@/components/redeemDrawer";

import { useSearchParams } from 'next/navigation';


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

// 记录page
export default function RecordPage() {

  const [list, setList] = useState([
    {
      name:'Smart Pods: Oolong Tea (0%)',
      order:'202504211136',
      count:3,
      date:'Jan 1, 2011 8:23:10'
    },
    {
      name:'Smart Pods: Oolong Tea (0%)',
      order:'202504211137',
      count:9,
      date:'Jan 1, 2011 11:11:10'
    },
    {
      name:'Smart Pods: Oolong Tea (0%)',
      order:'202504211138',
      count:8,
      date:'Jan 1, 2011 18:24:10'
    },
  ]) 

  const back = () => {
    window.history.back();
  }

  return (
    <div className="pt-[84px] px-[52px]">
      {/* <h1 className={title()}>scan 111</h1> */}
      <div className="flex text-white h-[80px] justify-center text-[36px] items-center relative">
        <div className="w-[48px] h-[48px] absolute left-0" onClick={back}>
          <img src="/Back.svg" alt="back" />
        </div>
        Pickup Record
      </div>

      <div className="flex flex-col mt-[48px] gap-[48px]">
        {
          list && list.map(item => <div key={item.order}>
          <div className="text-[#5F5F5F] text-[22px] mb-[12px]">{item.date}</div>
          <div className="flex items-center">
            <img src='/pods1.png'  className="w-[100px] h-[100px] mr-[24px]"/>
            <div className="flex-1" >
              <div className="flex justify-between text-[24px]">
                <span>{item.name}</span>
                <span>×{item.count}</span>
              </div>
              <div className="flex justify-between text-[22px] ">
                <span className="text-[#5F5F5F]">ORDER: {item.order}</span>
              </div>
            </div>
          </div>
        </div>)
        }
      </div>

    </div>
  );
}
