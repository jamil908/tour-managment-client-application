import SingleImageUploader from "@/components/SingleImageUploader";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useAddDivisionMutation } from "@/redux/features/division/division.api";
import { useState } from "react";
import { useForm } from "react-hook-form";

export function AddDivisionModal() {
  const [image,setImage]=useState<File | null>(null)
  const [addDivision] =useAddDivisionMutation()
  const form = useForm(
  {  defaultValues: {
      name:"",
      description:""
    }}
  );
  const onSubmit = async (data) => {
    console.log(data)
    const formdata = new FormData()
    formdata.append("data",JSON.stringify(data))
    formdata.append("file",image as File)
    console.log(formdata.get("file"))

    const res = await addDivision(formdata).unwrap()
    console.log(res)
  };

  return (
    <Dialog>
      
        <DialogTrigger asChild>
          <Button>Add Division</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add Division</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form id="add-division" onSubmit={form.handleSubmit(onSubmit)}>
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Division Name</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Division Name"
                        {...field}
                       
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Division Description</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Division Description"
                        {...field}
                       
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </form>
              <SingleImageUploader onChange={setImage}></SingleImageUploader>
          </Form>
        

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit" form="add-division">
              Save changes
            </Button>
          </DialogFooter>
        </DialogContent>
     
    </Dialog>
  );
}