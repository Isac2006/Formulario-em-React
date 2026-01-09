import "./App.css"
import { useState } from "react"
import{ Controller, useForm} from "react-hook-form"
import{yupResolver} from "@hookform/resolvers/yup"
import *  as yup from "yup"

type FormData ={
  name:  string
  date: string
  subject: string
  description: string
}

const schema = yup.object({
  name:yup.string().required("nome e obrigatorio"),
  date:yup.string().required("data e obrigatorio"),
  subject:yup.string().required("selecinar e obrigatorio"),
  description:yup.string().required("descriçãp e obrigatorio").min(10,"a descrição precisa de 10 caracteres pelo menos ")

})

export default function App() {
  const {control, handleSubmit, formState:{errors}} = useForm<FormData>(
    {
      defaultValues:{
        name:"",
        date:"",
        subject:"",
        description:""
      },
      resolver: yupResolver(schema)
    }
  )
  function onSubmit(data: FormData) {
  console.log("Dados validados com sucesso:", data);
  }
  

  return (
    <div>
      <h1>Evento</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
       < Controller control={control} name="name" render={({field})=>(<input type="text" placeholder="Nome do evento"  {...field}/>)}/>
      
      {errors.name?.message &&  <span className="error">{errors.name.message}</span>}

      <Controller 
      control={control}
      name="date"
      render={({field})=><input type="date" placeholder="data do evento " lang="pt-BR"{...field}/>}/>
             {errors.date?.message &&  <span className="error">{errors.date.message}</span>}
<Controller 
control={control}
name="subject"
render={({field})=> <select {...field}>
          <option value="" disabled>
            Selecione...
          </option>

          <option value="React">React</option>
          <option value="Node.js">Node.js</option>
          <option value="Javascript">Javascript</option>
          <option value="Typescript">Typescript</option>
        </select>}/>
             {errors.subject?.message &&  <span className="error">{errors.subject.message}</span>}
      <Controller 
      control={control}
      name="description"
      render={({field})=><textarea placeholder="Descrição" rows={4} {...field} />}/>
              {errors.description?.message &&  <span className="error">{errors.description.message}</span>}

        <button type="submit">Salvar</button>
      </form>
    </div>
  )
}
