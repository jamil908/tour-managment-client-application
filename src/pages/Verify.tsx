import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { cn } from "@/lib/utils";
import {
  useSentOtpMutation,
  useVerifyOtpMutation,
} from "@/redux/features/auth/auth.api";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dot } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router";
import { toast } from "sonner";
import z from "zod";

export default function Verify() {
  const location = useLocation();
  const navigate = useNavigate();
  const [email] = useState(location.state);
  const [confirm, setConfirm] = useState(false);
  const [sentOtp] = useSentOtpMutation();
  const [verifyOtp] = useVerifyOtpMutation();
  const [timer, setTimer] = useState(20);
  // useEffect(() => {
  //   if (!email) {
  //     navigate("/");
  //   }
  // }, [email]);
  useEffect(() => {
    let timerId: NodeJS.Timeout;
    if (email && confirm && timer > 0) {
      timerId = setInterval(() => {
        setTimer((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }

    return () => clearInterval(timerId); // cleanup
  }, [email, confirm, timer]);

  const FormSchema = z.object({
    pin: z.string().min(6, {
      message: "Your one-time password must be 6 characters.",
    }),
  });
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      pin: "",
    },
  });

  const handleSentOtp = async () => {
    setTimer(20);
    try {
      const toastId = toast.loading("sending otp");
      const res = await sentOtp({ email: email }).unwrap();
      setConfirm(true);
      if (res.success) {
        toast.success("OTP SENT", { id: toastId });
      }
    } catch (error) {
      console.log(error);
    }
  };
  const onSubmit = async (data: z.infer<typeof FormSchema>) => {
    const toastId = toast.loading("verifying otp");
    const userInfo = {
      email,
      otp: data.pin,
    };
    console.log(data);

    try {
      const res = await verifyOtp(userInfo).unwrap();

      if (res.success) {
        toast.success("OTP VERIFIED", { id: toastId });
        setConfirm(true);
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className=" mx-auto w-fit  min-h-screen ">
      {confirm ? (
        <div className="flex items-center justify-center my-auto h-fit  ">
          <Card className="w-full  max-w-sm">
            <CardHeader>
              <CardTitle>OTP CODE</CardTitle>
              <CardDescription>
                Check your email .Enter your otp to login
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  id="otp-form"
                  className=" space-y-6"
                >
                  <FormField
                    control={form.control}
                    name="pin"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>One-Time Password</FormLabel>
                        <FormControl>
                          <InputOTP maxLength={6} {...field}>
                            <InputOTPGroup>
                              <InputOTPSlot index={0} />
                              <InputOTPSlot index={1} />
                              <InputOTPSlot index={2} />
                              <Dot></Dot>
                              <InputOTPSlot index={3} />
                              <InputOTPSlot index={4} />
                              <InputOTPSlot index={5} />
                            </InputOTPGroup>
                          </InputOTP>
                        </FormControl>
                        <FormDescription>
                          {timer > 0 ? (
                            <span className="text-sm text-muted-foreground">
                              Resend available in {timer}s
                            </span>
                          ) : (
                            <Button
                              type="button"
                              onClick={handleSentOtp}
                              variant="link"
                              className={cn("p-0 m-0",{
                               "cursor-pointer": timer===0,
                               "cursor-not-allowed":timer !== 0
                              })}
                            >
                              Resend OTP
                            </Button>
                          )}
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </form>
              </Form>
            </CardContent>
            <CardFooter className="flex-col gap-2">
              <Button form="otp-form" type="submit" className="w-fit">
                submit
              </Button>
            </CardFooter>
          </Card>{" "}
        </div>
      ) : (
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>OTP CODE</CardTitle>
            <CardDescription>
              Check your email .Enter your otp to login {email}
            </CardDescription>
          </CardHeader>

          <CardFooter className="flex-col gap-2">
            <Button type="submit" onClick={handleSentOtp} className={cn("w-[300px] p-0 m-0 cursor-pointer",)}>
              Confirm
            </Button>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
