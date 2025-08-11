"use client";

import { useState, useEffect } from "react";
import {cn} from "@heroui/react";

import { Drawer, DrawerContent, DrawerHeader, DrawerBody } from "@heroui/drawer";
import { RadioGroup, Radio  } from "@heroui/radio";
import {NumberInput} from "@heroui/number-input";
import {Button} from "@heroui/button";
import { Alert } from "@heroui/alert";


export const CustomRadio = (props) => {
  const {children, ...otherProps} = props;

  return (
    <Radio
      {...otherProps}
      classNames={{
        base: cn(
          "inline-flex m-0 bg-content1 hover:bg-content2 items-center justify-center h-[68px]",
          "min-w-[calc(50%-0.5rem)] cursor-pointer rounded-full  border-2 border-transparent bg-[#212122]",
          "data-[selected=true]:border-[#FF4C33] data-[selected=true]:text-[#FF4C33] data-[selected=true]:bg-transparent",
        ),
        wrapper:"hidden",
        label: "text-unset text-[24px]",

      }}
    >
      {children}
    </Radio>
  );
};
const RedeemDrawer = ({isOpen, onOpenChange, requestRedeem}) => {
  const [showType, setShowType] = useState(1);

  const [quantity, setQuantity] = useState(1);
  const [flavor, setFlavor] = useState('Oolong tea');
  const [level, setLevel] = useState('0');
  useEffect(() => {
    if (isOpen) {
      setShowType(1);
    }
  }, [isOpen]);
  const onOk = () => {
    if (quantity <= 0) {
      setShowType(3)
      return;

    }
    // 核销成功 消耗库存
    setShowType(2)
    requestRedeem && requestRedeem()
  }

  const onDone = () => {
    onOpenChange(false);
  }


  return (
    <Drawer isOpen={isOpen} placement='bottom' onOpenChange={onOpenChange}>
      <DrawerContent> 
        {(onClose) => (
          <>
            {showType===1 && <>
              <DrawerHeader className="flex flex-col gap-1">Redeem Smart Pods</DrawerHeader>
              <DrawerBody>
                <div className="text-[#505152] text-[22px]">Flavor</div>
                <div>
                  <RadioGroup className="flex" orientation="horizontal" value={flavor} onChange={(e) =>setFlavor(e.target.value)}> 
                    <CustomRadio value="Oolong tea">
                      Oolong tea
                    </CustomRadio>
                    <CustomRadio value="Electric Blue Razz">
                      Electric Blue Razz
                    </CustomRadio>
                    <CustomRadio value="Frosty Strawbreeze">
                      Frosty Strawbreeze
                    </CustomRadio>
                  </RadioGroup>
                </div>

                <div className="text-[#505152] text-[22px]">Nicotine Level</div>
                <div>
                  <RadioGroup className="flex" orientation="horizontal" value={level} onChange={(e) =>setLevel(e.target.value)} >
                    <CustomRadio value="0">
                      0%
                    </CustomRadio>
                    <CustomRadio value="2">
                      2%
                    </CustomRadio>
                  </RadioGroup>
                </div>

                <div className="text-[#505152] text-[22px]">Quantity</div>
                <div className="bg-[#212122] rounded-[16px] px-[10px] h-[80px] flex items-center justify-between">
                  <div className="w-[56px] text-[46px] text-center" onClick={() => {setQuantity((t)=>t-1)}}>-</div>
                  <NumberInput value={quantity} onChange={(v) =>{setQuantity(v)}} className="flex-1 " type="number" hideStepper classNames={{inputWrapper:"bg-transparent group-data-[focus=true]:bg-transparent h-[80px] data-[hover=true]:bg-transparent", input:'text-center'}} />
                  <div className="w-[56px] text-[46px] text-center" onClick={() => {setQuantity((t)=>t+1)}}>+</div>
                </div>
                <div className="flex items-center text-[22px] gap-[4px]">
                  <img src="/box.svg" className="w-[20px] h-[20px]  "/>
                  <span className="text-[#747474]">Inventory:</span>
                  <span className="text-[#FFFFFF]">100</span>
                </div>

                <div className="flex justify-center mb-[30px]">
                  <Button onPress={onOk} className="bg-[#FF4C33] w-full text-[#FFFFFF] text-[24px]" radius="full">Confirm</Button>
                </div>

              </DrawerBody>
            </>}

            {
              showType===2 && <><DrawerBody>
                <div className="mt-[50px]">
                  <img src='/correct.svg' className="w-[48px] h-[48px] mx-auto "  />
                </div>
                <div className="text-[#F3F2F2] text-[32px] text-center">Redeem Success</div>
                <div className="border-[2px] border-[#2D2D2D] rounded-[24px] p-[32px]">
                  <div className="flex items-center gap-[16px] border-b-[2px] border-[#2D2D2D] pb-[28px]">
                    <img src='/llocal.svg'  className="w-[48px] h-[48px]"/>
                    <div className="text-[28px]">Korea Store No.1</div>
                  </div>

                  <div className="mt-[28px] text-[24px]">
                    <div className="flex justify-between">
                      <span className="text-[#5F5F5F]">Redeem date</span>
                      <span className="text-[#FFFFFF]"> Jan 12, 2025 18:00:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#5F5F5F]">Redeem item</span>
                      <span className="text-[#FFFFFF]"> Oolong Tea (0%) x 8</span>
                    </div>
                  </div>
                  

                </div>
                <div className="flex justify-center mb-[30px]">
                  <Button onPress={onDone} className="bg-[#FF4C33] w-full text-[#FFFFFF] text-[24px]" radius="full">Done</Button>
                </div>
              </DrawerBody></>
            }

            {
              showType===3 && <><DrawerBody>
                <div className="mt-[50px]">
                  <img src='/remove.svg' className="w-[48px] h-[48px] mx-auto "  />
                </div>
                <div>
                  <div className="text-[#F3F2F2] text-[32px] text-center">Redeem Failed</div>
                  <div className="text-[#5F5F5F] text-[22px] text-center">System error. Please try again later.</div>
                </div>
                <div className="flex justify-center mb-[30px]">
                  <Button onPress={onDone} className="bg-[#FF4C33] w-full text-[#FFFFFF] text-[24px]" radius="full">Done</Button>
                </div>
              </DrawerBody></>
            }
          </>
        )}
      </DrawerContent>
    </Drawer>
      
  );

  
};

export default RedeemDrawer;