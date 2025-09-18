"use client"
import React, { useState } from 'react'
import Image from 'next/image'
import { TEMPLATE } from '../../_components/TemplateListSection'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Loader2Icon } from 'lucide-react'

interface PROPS {
  selectedTemplate?: TEMPLATE;
  userFormInput: any;
  loading:boolean;
}

function FormSection({ selectedTemplate, userFormInput,loading }: PROPS) {
  const [formData, setFormData] = useState<any>({})

  const handleInputChange = (event: any) => {
    const { name, value } = event.target
    setFormData({ ...formData, [name]: value })
  }

  const onSubmit = (e: any) => {
    e.preventDefault()
    userFormInput(formData)
  }

  return (
    <div className="p-5 shadow-lg border rounded-lg flex flex-col gap-4 w-full bg-white">
      {/* Icon */}
      {selectedTemplate?.icon?.endsWith('.png') ||
      selectedTemplate?.icon?.endsWith('.svg') ? (
        <Image
          src={selectedTemplate.icon}
          alt="icon"
          width={70}
          height={70}
          className="object-contain"
        />
      ) : (
        <span className="text-4xl">{selectedTemplate?.icon}</span>
      )}

      {/* Template Name & Description */}
      <h2 className="text-xl font-semibold text-primary">
        {selectedTemplate?.name}
      </h2>
      <p className="text-gray-500 text-sm">
        {selectedTemplate?.desc}
      </p>

      {/* Dynamic Form */}
      <form className="flex flex-col gap-4 w-full" onSubmit={onSubmit}>
        {selectedTemplate?.form?.map((item, index) => (
          <div key={item.name || index} className="flex flex-col gap-2">
            <label className="font-bold">{item.label}</label>

            {item.field === 'input' ? (
              <Input
                id={item.name}
                name={item.name}
                required={item.required}
                onChange={handleInputChange}
                placeholder={`Enter ${item.label.toLowerCase()}`}
              />
            ) : item.field === 'textarea' ? (
              <Textarea
                id={item.name}
                name={item.name}
                required={item.required}
                onChange={handleInputChange}
                placeholder={`Enter ${item.label.toLowerCase()}`}
              />
            ) : null}
          </div>
        ))}
         <Button type="submit" className="w-full py-6" disabled={loading}>
          {loading && <Loader2Icon className="animate-spin mr-2" />}
          Generate Content
        </Button>
      </form>
    </div>
  )
}

export default FormSection
