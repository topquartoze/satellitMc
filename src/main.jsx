import "./style.css";
import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronRight, CircleHelp, Copy, CreditCard, Crown, ExternalLink, Globe2, LogOut, Menu, MessageCircle, Pencil, Plus, Rocket, Shield, Sparkles, Trash2, UploadCloud, UserRound, Wallet, LockKeyhole, X, Zap } from "lucide-react";
import { createClient } from "@supabase/supabase-js";


const supabaseUrl = "https://rimyhojntkenujneoxtm.supabase.co";
const supabaseKey = "sb_publishable_AENzo0zVE6ZO5kndDeGRbA_K_7M91sv";
const supabase = createClient(supabaseUrl, supabaseKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
const SUPABASE_URL = supabaseUrl;
async function adminSignIn(email,password) {
 const response=await fetch(`${supabaseUrl}/functions/v1/admin-login`,{method:"POST",headers:{"Content-Type":"application/json",apikey:supabaseKey},body:JSON.stringify({email,password})});
 const result=await response.json().catch(()=>({}));
 if(!response.ok) throw new Error(result.error||"Não foi possível entrar.");
 const {error}=await supabase.auth.setSession({access_token:result.access_token,refresh_token:result.refresh_token});
 if(error) throw error;
 return result;
}
async function uploadServerImage(file,folder="servers") {
 const safeName=file.name.normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").replace(/[^a-zA-Z0-9._-]/g,"-");
 const path=`${folder}/${crypto.randomUUID()}-${safeName}`;
 const {error}=await supabase.storage.from("server-media").upload(path,file,{cacheControl:"3600",upsert:false,contentType:file.type||(file.name.toLowerCase().endsWith(".mp4")?"video/mp4":undefined)});
 if(error) throw error;
 return supabase.storage.from("server-media").getPublicUrl(path).data.publicUrl;
}

const DISCORD = "https://discord.gg/2TkawxHFCN";
const SERVER_IP = "satellitmc.minecraft.ceu.gg";
const labelType = { associado: "Associado", patrocinador: "Patrocinador", pego: "Pego" };

function Logo({ small = false }) {
  return <span className={`brand-mark satellite-brand-image ${small ? "small" : ""}`} aria-label="Satellit MC">
    <img src="data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20192%20192%22%3E%3Cimage%20width%3D%22192%22%20height%3D%22192%22%20href%3D%22data%3Aimage%2Fwebp%3Bbase64%2CUklGRg4qAABXRUJQVlA4WAoAAAAQAAAAvwAAngAAQUxQSH8RAAABDAZtG0lK%2BNNuZ%2BYeABExAXxadaLF2IwDDszFipmpCl7kF6gjM%2BYDNmYKF3Aj68BeUP6ZGq1thiTpi8gce6bHnlnbtm3btm3bVu%2Bsbdse2zYbVcH3nMrIyOyO2vwdEY4AAIkazJFHkpaASu5PN7Jt17byVSYQg4ZYSIAwfgxEoHG%2Fhas9TQKYmBruPXvNg9hrjrnOTyAiHEq2Uje3SR9WiRK4oPEL6H%2FqIqKaXY%2Fas3dyB4XsIhrw9FwAC18cQLyIgdNuiwFVlsCCHYkXsV%2BnDpWYJALLhjBevMB%2FRFljwnt%2FwpTwYvHmiWhPSIXrWxJdB2kXdiJWiMAYrzjGEnjdNuJt4jGjkVBmw%2BJLZjyOmOe8RdRlodNaLIrpAwhsVnTAY6ekFt36DB7St2vSRPtAYOHu67cnaj0RpnFQsQGrMIV4k7Oe%2B2nS4lWlUt2ise%2FeuPs7VhoNM%2BO%2B9ttAYGTEio1F0%2Bp3jrXIcqbitAF%2B%2FRgl3E1xobG4Hk%2FWA0YIqbTjlBTKuE4LQBu5PvEi89tOh003lDXZTimJH4vN79SAss5uLes%2FMYdwXm0JURzzKim%2FJQ1eApkd47g0aFu%2FHrWqMuXXfQYxrwp%2Bx7%2BB8F2rte%2Bkki99zP9m8iPdKKoqlfSpe7dIKh6z0OOKrpf8DWX8YItcIQBM2bF6CozoEgD458q1kpuIWMDbb33eTGT54wga%2FV9VSyVQPrZaTjlbQ%2BmyMID4%2BuSeSQPwUO%2F%2B3qMBoUwGLMJWqCYeV1FcJfjhpKtYJWwyKNu3VZguyHj8BCC1MZngpFhY42THuRRXBe6%2F3GinclpKABMe2cLRnFhzN%2F7dGTk2Da21LMpfJ3WcTFGVYE%2BttFAA%2FrhsaHN3Qc6GCKVNDmgdqOZvDtahoeUGxMPj1eu1sb7HYrU0QP2np%2FZJKDVbREz3Q5h8UMbTGvxLYnjbiAXHz0BamzpS2ZUAsLR2v3bN1gU567HM6mwIXl2o65PAHRSFxgPrjDFwvqEkgKkP7xAn0og3A74KIr%2BiougqjlhKazMeGD9WwVvbrak5bIWSAjDm5nWJqKlqEmNtZljlQH6zFetQoDYs4mxIvdF2d2wvxq2ulhqQ3585yOUiTcEnQqUku5Rba2Wd0qauP%2FGguBYiu1d4P3cp1X18QpcmCVQWjfTqilGBbZ18XEZxSDygPkdnEEdqpQDMeXrX1rm5SER7IRU3raXop7Q%2FEA%2BJH4fMbi9%2FplmYI1AnPbhZToHK6SsvdrkJdyWExpIaYgHTG71SORinn4BWGrB%2FXTDYoZTl1%2FOfy88yyI%2BV2sTGxMPhF5NS0n1a1kE89U%2BTSQvUuk%2FO6kfEM3IfmYHLnhDOUmhsQ1Ew%2FMKt3W8Xb7a6%2FCIWWfryVsT8P6tLq7OgIiiOpXId4sHwOzbkG%2BfWADuVC6BxI8b993%2B98aFmooQaHNqu6s14sPS%2FnLLQadrgk8Emd9OAZ%2Fy8ljEaDWVs7pI1%2FZB4mKJQ%2BKn%2Bfx8R6MnbM31R9g9%2FMKKtytrHf%2FKoCWPyo%2FJg4mHw2mL1th5ej5CNmZfC6BzCN59qElpAEOcU9gmDInoywWGaSiQYiBZ42VtTRq2nunLTjlFhkS2vQTzMeKMh%2F8yQ1wEo1s1ntN40A3oug7Y%2BMTVacwpOayV%2BIxaulDzYOX0FsFbhC%2BL%2BJ9B2FpRXSkVtIH3hxOsqisOkN2hjyaIJTjmLDE5jdx%2FmvBL%2FrOf%2BSjGaUGnbMJR4EPwchJe19Xsy4txuDhK%2FE%2FfOGHZtT6%2BfCxD6cAqJTwOlD1ppdFP6spdCqJSKQz2Y01qfLZr2xpvvb4nvTCDeI4tjWRyoFOFSG6ANkKHsSI%2Fmy3irsQCgn4ybYsYcAPMwjQWdiYXAg%2BuMzsOLUo%2BnICRxDsVelbGslaizWb3v6eaxozxgr21foigIfh7CX6WRDOyLxuSYecLsXyuTzr%2BaumyyPEhXIDRL7BvkajaoMeutWvMPA2X%2F2dLX%2FHtAZb489qJ8UMUNCjPbsyBS5yFIP5deayVfwFptUgv8saGjqTLWeZrNAbtohNcsrQ4dEEZnefGXfYBq5wYz8ilq3c4PnKiY3t5CL1kGm71tx%2FZkhKNAh4CPeZ6%2FBnEN2KolejWaopgx1up7HY6OFcB1wF%2FGQZtyqFmz%2BzC1C1jEDXeHpvd2pkC6%2FXKu5CZTvI%2BuaT8fDzXkiGjC%2Fc7KBEfZxa8d2LGS8ImfcGOOmIgIwpHEESwOA397Fa0V2qscA4iLDICZj%2B7Gnp63wWJxdAUcmdZyjVBD7q%2BqLTPuLRACOKK1w3bnZIf%2FrMEp%2FyXNTMsYFmzG463zfhTHA07ZyYE4%2FLkrLLazofvmaxBu%2Bpyewea8n7x7nuf9%2F1w1GvUgEAYGoJaGC5WlRprhgfmbhpyx3Pf1lYAz25LVl8nrOdHI8YZMQISv4kM1vtmfoqAL%2FQMv%2FiPJLo2HP3iztfGyCWa1luypUI1d4VTh%2F05qO3zv1hTS%2BC5KmnzbB2c5lPxrDXi%2FRNrIatzA12YHVwXm3BwzFtq0rNMxn5YdSvmBVeRljpGSVDFgMH0hGnjHNfUInH3Na4YDUMrLogOq9raRzv2QZw5oXJoq6xJOD75wzpIpeLbjMwvSfFAKYIYrddJfjNB5wiMdMvyc2%2FgMqEJTqjnl8xKgW%2FXgzQENyLItO8xmWaNwXjv8ogQKI6rETNGldMPYNCVLghb4ag4g99zqiZk493wRMLDkydqKgHfQWg2UWuxRu9BHyRrrB21HUbcTb908YTaHvb4E1uYZik4%2B0gitcGAaojhm1UHpiC8EoGXWu2groHASc%2BfJkpr2fM6qfIP2Kw75c2bbjPnziFUFpbVvyaBkbQrPas%2B4a53H4pi%2BhmqeUpjAHRU54YfcKxmjI%2B89vpcbURWUdnt6vpeSdfH5FPtekVeh8qko07d%2BDzq03dINc3oAwJJ3ju3mRlQFpZO%2BEoDxRBg7twNj3ukOmeOK%2BZ%2BdWBqcq90mYtS9QZclgPmvHtjJjagKSlcOT7Irh%2BdKXOPF9KHJAA2R9HBHCVe7dYnZcZBpq63Zz%2B%2FfgYji8BGMiO%2Fw9DwnQiu1oifjOdeZzY3UBeGTZlAajQPdunD6GDJtZwhgxiM7t3DG9awKKHU94eNVgFG43ScgYjrB%2BicelCSUw3Pvgdaj96KU77PS6vSNKaEBjL13%2B9ixhK0GSgMv%2B0uoYW0485tZeECW0RyFZIcgDxL2XU7MKTGmU%2FZxdJtYW8GPT196VBURPOmCa2RZGbWdCJlDoOe%2F1wqMQdYRmS2T2CTlE4c2jr3519dv7IgJXgWUOMsyDRfwKI9zaYvXgzZgTueYJ6V36k019fu2AVriPO51wv51zdpVEcGzDV22W2B0bmWW7%2FLKUmCJWudzHDpgztL3hsGd1sSlQ1pA%2FHj%2B0FyWZ4HbMeq%2B2KZh8ho9RtVm8VtHdKlkmwoL6CL4ZDuJaPzm7AFVIFEzLF2ugzBhnNMLgLm1Ox0IpaX0KJXmh3VDl5ev%2FODEXtUTwViHlJngNNTwRWwn01KywdeaUFkUCaRw9JqjergRVYCP9V9WFxxxDxP%2B7G%2FZYIHN3xrn8kXDkuneajAV%2FtQFTj%2B8aasRKSpCyU8azea5mc8d1Ca8ofZ24ucUW%2FlIRU0NzTbJnHSsT%2BOUBjB%2B%2B%2BDwhq2tS4okjptGFeGBdgRMoqXA5NAfuazlnoli3XVo4lprdCP8OkCqC9rQue%2Bo4GybWBI9cm6cZscXbN1YFrZk3nGOxedGBN7q8hwQKIp3arwT9sMyR0tVygL4%2BK13haFWKkYxsNc4KmgmWm%2BCUS4BRxbzGNixhW7HiHdUmlE95nQN6Xs%2FW4bO5kdWURaK9WJLw3VqzaP2Pl68zU3gzZB%2Bk5kwzaMwsueD2%2FxAG17%2Fu4HO7FVhtMn6fSILp77XzIFjodkCYRBJso0%2FjDJuSSqxSa3nS4scyjqjbV3vgALzEZRz8VJHExmgoU3GgVtQizimA41oKldXCImviQdTt9Ysp78DHWQYmrOwtP8ylgyn94P2fC42%2BD%2FRpMAlFAfDz2Utk9PXi6B1I6506s1aPKlwTrMexj4lX4%2BiYLiUNYjGdCJ6ZhUUA1jaKz2BuNaVf0qUifltROFQnMnCcB%2BopbE1LpXxhQ85qBG7at5n26S7TQta51jCqDtGJXwrxaHwOiW9rNwgO8r93cp4u09X8szUx8z5bMC%2BpQFBFDW3oijkF1JNbs%2BNLiBpgMLe3jkURu1nnyVT3zjDTKTCpFbEgqU7L5M%2FL0n54JzWlnOv%2Fnw4DqkYswXDSvhRikPhZ73aemUz42CLMPKvyNotg9NnTlhFfR4GU4kDAwGnNRuMNkQIbFo49mDSqf0fOHEa3GBtzYkxWWgsqwkUjulOCOt9ShFF4xYjhrNbRta3joIjpEF0S1z8OfFQ4fes7yULpEcIriNwJsV%2BOMOWOQdSDWEFLghWKn3kWqrm88xwIivLZBqLe2Z97bUOcDsqcdXYJdzotcP91EI0eXSAu6tQGcpO60KM%2FMc5SwAttDH5Bu9Oqk1Z8C9nwSYLLoPIy4tgV%2BAmyYEo652sZ8ao1%2Fkp0yeTBq8l2KrqgMC9FFOowHolo3NBRNUOYNbaiEEZhyO%2Fd35%2BIWCFtxAbhXkhU2HPYHYOjDrMS60OXEDVnly6Rbgue7chx%2Bi0x2nfaM86fRFdEhVpLOpMLNxcZbYXVAv4KrisxtxOxHKaPm3y0Bx3nf6%2FxoE%2FODESH4ebMk7W9oRfigFXbL8CvsK5ocIPeR5aeq%2BaLid8XgbUYbWVQCS2B%2BHgHIg0N%2Bawb4c3W5XE0p653zrurNPfNjnbWMKzSRKv1w35cwJEWoY3OyWE4RLzxt0oatr6attDn%2F2xb97qbAMsojA2oJ1hRFvajIVCJQzO1X0PKuByrfHz1aFXjEJCKQsydN5gl7WbZVXuB1pinsq6p7E8HZhVj%2FeqXQJYqXOAxEEUhZztvsu7wcMV2yqS%2Fkn7arra4%2Bq9Tv7OpCwxM9p9VS9iIdcKe86zyjtbUFVAKnw0n9BjLie%2FczqSCG8dJVIfO4dLPgWyqyOF7wLCVvyYluzSTTcdDnptMaBTmqWTchvFYRcLe5dSl8SRciTdJkLvYm%2B1m4vSuX8m2aVOsZ0dKQq82P8D7oMFOY%2BwW7auH%2FHnsOlm6wcnAlYqZ7O3jsQCr7dtsOxYBbImq4DJetFrFAXZxo5aH%2FJBI2BEA94PbqMa0w0QyU9TYEKM2u5AUTCjm7Wu%2FQ9AaVsWGhjvOt8om0bDLIU%2FJf7hLKjl07b3PLI5sSrYYexwCK98ufRRYOAt2nic6jhUBceDEM3io7J5nVnQx8b8%2B1oGvv0fILJTWYx6XJJNma4viI1eOav5DyJnXlkUsqMyczoxVhRb6vYckWO6y%2BbWPoss8yFwKkXFsa1r9x8h1p6kD0ONL%2FvS9UVx2vJZQOUYZFTlkHZRf8aLZVfmM5e59thNpOjzavdqxyHUidU%2FBYRuMthUaumgqvTBNRg6djLgs1ccNFUSM7croj2yOaeOF8%2BBHWcsWgJv9CqQc1xzbH3JqlpN%2Bv6L1KgFMPJISnwxHWzHH1NGDPtyl4PHrHT2ha3SFtsFFMX6rkrbG5%2Fnue73oz0sdrdZBzD3php%2FbPFccg1Krkq45OEfVwAAkKQZOG7xeyd0TZaWi2xv%2Fk9S81BarU399r3utT9nr3TSGheN%2Bui2A2qcV7vY%2Fgfk45Ttr8Iubvu077PuZtvvtNHgbkReI%2FUCC1wM4Yr16e0Yj%2BIoY6ATsQL8R5OaaUlQShxBkedPTqKI85SGXnwH%2FQRpNHBZ03lbYYmdLU3CqH%2Fct7j%2FxOpFSIlbiXgxe069VlhtFnRiMRUzxHQtpMJlVNSeUevpkHZaO84KGiK2L5TCGUkJRZ3yAUp2bMvCxpwGNlqJQ4obx3QdSvi6uD2xeDSE2by4IaJtbBnPFziO6X7IZb0ZL%2Bw4ajHO4pwCx5w2VfibR6zAwxdAbEacChxOLSdxRe5arf9%2FPycAVlA4IGgYAADQTACdASrAAJ8APqE%2BmEimIyIhMJzp8MAUCWwA1IpW4H6F5n%2FXHiJ9L5Q%2B06M9mAfPv%2Faepz%2B7%2BoBzpPMd%2BzPrXeif%2B1%2BoB%2BxHWLegB5zPqs%2F5H%2FxemHg0fCX8p4I%2BVL43noYs%2BxjUv7u%2FOvtX%2Fju8%2F5KagXtzwTdjbuX%2Bv9AL2z%2B0ecd9B5i%2FZj2AP55%2FWvG48DD8N%2Fvf2d%2BAD%2Bff3b0PP%2FT%2Fd%2Bfr6j9g7%2Ba%2F3f%2Fw9ln9z%2Fai%2FZhJW7mJ69ugslmYU%2FqdY2OB2a76CozNEJTY1CLPiGddgEDHq%2B3D1IPp5%2BLJW87bELjb9YKqafXFw27%2BPYnZYysIQE%2FpmbikhT6L8MK42uMS0s6q7Ejz2Nxfkes9bvoThxHz4nFd5%2FuMwXF82L%2F0XLDBpXoG6o4eTwYhca%2Bqe2M6jYNpFR7xYBteQQIrK9t6eRE4xQZggDbsWnHU9Szv53Z%2F%2BlSlmemudZWnAcOGB%2F6WhpzHYuEtAFj%2BGZOjh%2BQkvvfhSG4BC1Ko7GaslGSEQG%2BelCTZdhUoUXDyluarMWkVhxCWgL6UXsgxwMtohb9feVP%2By6N1Q11Qwxc1XgQ6OYrSY3bMUa%2FRIkZvOJ1DCE2Xdy2uaoIHoV2noq344lliwmj5JiIB4hqgSV%2Fxg5vX5il9nzl1cts4cOVESa1KJ%2F8dP2P9qtYpMjQ4fygA7sVOEY9C4GSLjLvVdiCT0y2%2BNBd5FLeXTj8E%2FZ5Hzbq4kDVf1cxOT7q1jZoNXVlfbqqxeLcxOfgjGWXGqmn5OIajtJFJGIFJKq67Ir6h%2FE%2FRlcbKGn6EHAr53wb7wI3FOBcZr9n6IOh2yzJCAAD%2B%2FFzQHz5uLwKAVr34cjZe1Zh6ZKRefZftFhL9NJKN2eFqeQin96n5Al%2F%2FfP6JGQfxmGpIEWls%2FXqc%2FezFkiG7algzB0gCDYXC2nQO0J%2Bd4SJBCvCt2U1YxGMzbW%2BYb33XEpD%2FX9jeYwpbvWbGs1041kx4XnlzEpTMuDoithbr3fB1IIwGJhuh%2Ffi6xVh%2F2ZPeibFbpfF2GgEOOzdo5PQkSuhbr8cdV0fafDnqXyMMWKhiVxqfnp%2BxtXNE%2BlR%2F%2BOJndZGLUsBSnKQd7vcIl9F6%2FjHNtFWm%2BgWKPqPH%2BxKpogtPkPKPpahJ%2BhHisynXywRHZ71ycWK74fZNIr3ryTvhEbk2IAagjqfW0k3cLDyvzDL8pbMYbG%2FXtrr%2BtHNzSFqvOweycjjWAEr15JLnnCHyMTk1aZbwyHDxKp9C209feJ1fNv1VGafIelUMzecvyBx1Civ4Zz%2B4%2FXarNUElZ3ylmUtAPVQSLA6%2BJltBm%2FabmruUGa401QuVu5vP9wFCGt2jxl1JYsRQyIgPYWDf497BPCGv%2Bd%2FLcqbQgbh%2FeKQsxJl3li6Ih8JcuNDIC1cFNaoS9TN5P4L65dGZsg1je7fnhdZZ7WR2yh%2FCdToPQY5pYftwUL3mjLau91fx0kiZsV8sekZG5dECNqLdvg8RYRd3%2B1GOwxh3WXXXkdJNhIPFcdLgOxAO%2BjU%2FK5jrBu%2F4Nfb1gbe4ZqX7AUwwXqnGM%2BJ6FFXZeCZmzNNsbUPrNtFre7tjCHEVR5ZvgYzb3fdYvpbNJP93gpIzVjo3PEFruOjKNnHz%2BJ%2FLsxu5k51zImUvru%2F0CHFbAaZugxQmfaBUPlOOdYLINcsbaYOKyizIHtmtJjRFRt8yriMhUSsQD%2BmL1YWhqmoRS63Rudq7vtSaqvrdfezYN%2FD51c%2BR4ZK83KkJ6aVElE70a3chQzpAzUr6rQLMZlSJ7wYwAHCXRMd6XmD5HROJZezRkghx5O8RsiWYabsOvQiX1GzB%2BNcSHquMqxzBgk1UP5K27D5WZOq%2FnDeiQBu0KX3nD6Mdo51INWgpUePlasW7WQFbJe%2BnNhzjTPmxFmwOy1yWQq9h0DOA9AjVjOT4%2BZ9D15CTEuq7qH%2BMB5d8JumFp%2F5O88BrU7JqS8QAH9CIORqI8SM%2Bb9cKcQlzKrHzBihoSqO%2FuM2Hl1HyxdpkPABUJg4MP%2BjPrNHzJog0R0TbnB%2Fm26ezY%2FF1bCWvePkZYcVduiDRZeBkgc3f0FkrhqgqS8EeCpOiz7YPvQj62A1psUtLXlq4KJf668nyTFD2o0JNEzyKiSuRG9WRpd%2BUYsw3C0YiRD2%2FXHINbbeW7ESRMwNHewYatdDc78UcxOjJ%2B6B7q5YEQPJVYKESL2XEirec6LEJBFz09XoZetN1iWW9YfrnCI22BrZch1CPVAhVM9IDWFJvr6Ts3SI7myxjaOXpTX3o0Tdhffs06Ar0f%2BeWY9mHbubfqIAUsER2G35DsJyBPVnxDwn%2Fm95pBGLDvbMUqDBE0pevcKLJCd9UtczX6VjUkT9%2FvtRj4IitpT8LB9wKIEYKHiqujTq7Z9S%2FNVi1ym7wxV99bqwOHEO3a3We%2BeaC%2B70utJ%2BDRDwrkDIC24M%2FyeoVJKg2u2Eo9jeL2%2BFKQcempSmmPBloaYwRPSOaARqHCVncz2tjrFUak2PhoTZW3hJYZgm1wDA2Z%2FSaBNi1es2TR0eb3h7HvgXIV6Pl%2FhGA7LIgINyFNmBpArQGCOpxD9cCIy2PxcfHJa%2BurgOL%2F6jQ1aeDaDI0aeBAqP9XUQo5%2Bz40YWf2mO7botZ5rlb9NcAG%2B1GiS2E%2By7Erwr1b7okvkwl%2FFiVK0eUBqe1ndKXvfk5QLtQ7hPZls%2Fw1%2F1%2Bp8VJHoqMYm7m7qswfW2H2%2BA3QfS2PGPVIqh%2FScdOgEDeYX6OmLz3P04Ds4bO8AmVxmFLSe3g0AE2t0soHlq1o7wfFnVfY8fdK3FsjO2zziB16WMO4JUJ0NNzem0VLfMuvk9xJGZXEAexoQeOhy5Xt7Oh4wd74SRq2xpiABntbjsA7BRUWmV%2FtrBB%2FFRbu9u7TY068ok0ZYpkLNqbCgM%2BlSDjYyLmW0lpCA3NciijwH8ijbC4HsTaJUmUpVEkotsnmpEWltToWHzT7fjx5nNtdXz8LQUF%2FGCUBmdHcz3QGazhrdw%2FiZTuOF2hvUPvhY0E8e7CY604azXWeKIWbrU14%2BDkb%2BZyN%2F2GwIeYuxJJKRpAz76%2FkDehPR%2FGP08vTdc8uj2boLPwwWMQ%2BQDM4%2BnBEqv2jkORCCnrODQmGbgGRnA21KbVBDeHlvVntCz7vR8mndjWPtZdT8Ziu44Dxa8KZO%2FK73eSBAkQZILQxp%2FfQQTovcRQdbyk336LyE1X543Fr7yV5l4qM8NjprxCwsA5SXuGlqxVf2s9ke0VfzgUBGIKBwgSLcPix%2FkAw41EDsvaEX6lLPulSb0jHgANO%2BHpzU5htQY029eUlaZIuNeo6FFc83D%2BZJCrbn4OZav67N4XgPreqjjB1obaGx2yHZdsjrnKhHQ%2FmvNIU52tVE%2Fr%2B8Uq6k%2BH%2Bom1eXNCypR078Caej08PYEVewTWSqa48WwnkbaML%2BLRKPcnX%2B18TJ8bWFG7eivL2EUJqmLf8pplrF6%2BN5QhJVKhE54ejWq5FogR3aO59cLu%2FgupeyGp9w7XESII6m0ku75e%2FYUv5m5SrcbynkobGWP7IBT%2F%2BFlibWSc9bob4xcqhjuv91AvpStwck0aK2%2BHpEvKSqee7Jx%2FFbRZ9LWAm%2Fe76Gb9i8VoLpObov7y%2BVW2tp1tHplSbpN1U9EtMMtoJifIR0UIVYXcD98fXKhA4WbsvX9k%2Fj%2B9N0pXPd1pSbIZqFlES0A1e4zEJ9wQ%2FB1F9qtEM5%2B%2FMKcVogXMXkA9uPkFCdDmglv9l9C3yHlAJmb4EwNhHozsa89YuzbCUUwhN4CaSkSl9lHvDLf2zPMAyTZDLuh5dWqOZeCQWDN1PETX21uvcUdONIj9gmVu3ULab7ahTNU0qqk16r2eXfBYL9RJru9slUFKlu%2BP756Q2U4yFn0EcSmyNdNdaSEzQv3dENfwZGdqvxie373YF5qL%2FlLPZJ87G9HI%2BWv5v6pA2fModRzAKKo4%2Bx82IK%2BT62aakrsXip48r9KU5bzB5vulBIJGpVpZeb7V0CNKDIVkLZQxJ7mv7%2B9waJBJIN0EobFczn69ryOSJeyFRJNtW3T8e8eKjw1FnVGEP9l20%2FOdsRdEQPWdzwVdriWLdiEFplCtekvb8QofzmEoHtMx%2FBHr2IEoGruDUVZbU4LWLjzSdIp2888oSP2l7%2F8cvkevVunWJEEYKpBlVSpvVhO7Dn%2FEQO8Vd3QCctUdYYw%2BrwmGuM%2B8E593wNxBBz%2FCGkCLRRY7daDnHayDa7O5JlnfoG0ltAIDLtKy6U9kRLlGPimUp2kX8vv%2F1QwFtNbbLTjX%2B8x4McfS9cVVnufI%2FfrAWOm4jO396AMBT0rUahOY3pIC351sP0NswOtDDhj%2FaOLyFc%2B6V1MONFBZcD8mAvmL9Z20vY6gw1zuVcIeWGT0IUufKnzCFcmqMg9V%2B3myjoidHKw9i0IAJyULBy5A82RQFdmJ7arJt9W6ZhUXswIYKLfWBOZGc%2BXEtxFeDn0cTfIdW%2FCu9VfzSLIV6trruCLSul759UPtUi5Qtp%2FuxbvifX2bkv8HzZyoW6DTxB8C8s%2FL4zkolzCSrj9MblpnxyGZGFLIwdg8mfBSRfz6LAruCgu776RVt9gw1J2FluRJ7KKm1bo5hTx1sFcif4mjhtA0hRSqzh0ZOvtZ4R400VZRA1gBqaSU%2FhkxjXpa0VUC%2BsUbn4pl7aUvaQxk%2BUFROSwH63UJhS0IhZI3t8DSq80JiUaleOw039du6ICs5XgsIuhb2twwc0v0NyxRvPWQcdkT3oMfXUAKJAxYLdBg5mZ0M2rUO3o%2FTmPKe5Nu3weTerQ%2BwXIbRCs%2FoJKjrNpOc%2FHPv53cuwXKi38T5H0Zul0XoVkOkA4%2FCsJ5poYFt5n0vZIIxDUy%2B2c49o461sojlSADq9GEyjxeupFny5WWSmCBSfMc14F3EyNmPXQS2eO4YdtZYosAnTXdFTinY7MwKznx%2BbGVd6ieChvYfoccsA%2Fnk%2Fv3%2FD8UOpMcMLiHmt3fQZa%2BNwkOEdXKoNXEiRWoDt76CCKczby99PCYoXkrbr6pdQIRDeu2hVyoSGR0HXEuhk1noovaO1aP7eaq%2Fmtrhab7dcw%2F9Y3AG2ZwUMpF9VdYAYEpB2K5tZOAkbVpZGE3rEz64h28YJcz0RBra1u%2Bsez%2BqmuFGJXp2OF%2FaeTmOykCwoKGuC5u64MmKrMQD316v3838ePlu73cwYwDlERV2OhbleX1u8zMJwqB%2FT5%2Bd4zrL44sve%2FD5x%2F8P9VqNLN7td7dKrvwim%2BBAg3Y0AApOk4OpNQvh9dqaPTKy8215PIxL2q5RRVki5HTrEv5nRWk56Eb6nfj%2B1Lcaz%2BX8%2BPYQ0NVSOzRuQrL%2FE7SrF02SuMxVTPeuttkOfNrJgfntTS8sl32BZOHyOAXYyCpO6nVjAWInB5Q5ym5fb7x7IL%2FVSXRFLCdcPlDKsL9RYU9nVVsbI7lgQSeZA1TI71hxPrOkbZNry3TLkOA28rd6z1Ejjyii2lFH4Hv2yYB%2F1CJ2na6PLT6ZlqPR0w7NtuwbYUKkA11%2BcYnE7Ex4As06R4nrChD7EkC%2BfNAy%2BDV8r0Lw%2Fh0%2BbpeKxuotcw9fXYC74EKVcHVChB%2B%2B%2BPBYmVpppdEgcJjRapay0DCY7o6W6hLksNI1jCjzQqDlHaWhGTn02NcYvAO9%2BEsbnxaDFAA2l0IveHQ35edO6fuCFluYjScycSzGJz60tNsdxkEqx1bFltwLYDCfRMYXh1118bEqxcG%2BaFy%2FX2GEhh1DQMNTvYCLSjz6Id3CCzW69IP3JNXuJQtvnoW564QkbcVD4GvGDICmWj3T2CBfDt8j9XMs3igiZh3IsmsuiYa1Kf6kJu0O%2FbO%2FKTAmSZt04EHX4oonVpv8GgNfXDGvE6kw6dCezjT3aR3y8fyUPlA10JYOsT9TUhRGdRZ2kfdZsQ%2FWJUUPW2MuLgfU1e5MDm66ssjfYNQxLPC29XVImumUvsOrUhw4mnTvRNXrwW0sk9DEYNf3nIxypL%2BH1zqi3WlFfA7AM1up5RXh%2F1V0wT1D8Xu1s0cxcle2DqLwWEQKA4S6f03JQg%2FiRZyK72yZ8b2%2BsONHJmnDLVtgxHISBUJJa%2FBrrnIQVGnR8j2L1Xx4JzSo9XuRr7ub%2FT5i1PbozHNhE4fMpwmfn6BxoWqvf71jTgKM6ZWBAPTqIQ02JjW74ka7Nh1q8z5dt%2BCUvDJT%2B7D3w004YIJGZdDxbdUdwT77yhNnBIts2gZqDxAtwbdeIUT8FgVDviuy6Z%2B93YgeP9uKpRQXN%2BYTm48ngwYR6uv7UwQELCy5h0HRpgboCwmaR%2BLyrEBuewSqaTFm%2BM6Zace663Os%2B6Bhf%2BYYqc75QpG8cuNmxorP1fLekOs9CfhXcGGXchzzGEfPGu0MY4%2BCAqW1cT5opQl9IlxkYdCht0H1rLS2SvuzO4M2RHjI3Xm3JFkLVFysuZKADk2896BAUdRzPqVgGFI7%2FG8Nzxrc1bsqpGFHCP9ep0REGBotNJbDWJykT6Ho46ES4SKtV2MXJwXOW%2Fwefwcz3th1RjqH6DZ%2FMKXFZrxR4vBaQpgz02O0p6scpVVFVBSV6bprl%2FeZcNBo61lgDfcQkvvxwZ8WlYzUqZc8XKdpgBGzbifRGYFki6R7Bdw%2FQhNmnONkg7TBdVcJMJxS10xKw8hs9rRjAYhs6PqjpUag47DqlLrvtzGYNkRjmzJN1CTJkaS%2FddgqHGqcASiS2R%2Bp3225%2BkBswbXOYYt%2FJe1sch5kuYH9gBnzXzrpYt4Sw8VFZDvBqyWfntCG6Xw7PFf3UvmA4utxv2I1OoxiSVpVDy2E4LxvgqzY9HAt19DVY68W3M%2FwudsZhGZwPG0RjEfj9y78QzSzq%2FqUD8wp4EvFzN4mUDfq2%2FAfCyWy%2F1FCctAsA3q4DEKR9UVS7Mz8BAi9Gv2KSX1HLLFu%2BoxL3pNOh42cf0xZFDxvV6hb80CJ%2BXDyH0bSDkmKuotTdbA1fvDigtStAbyAb%2BAN9xsMW5XFG1DRRjCdhFynI69s6KSLtYQitD3gpoQHQCV0Rbklsm2fs%2B%2FXsRiMyY1wH9yROd61Zh%2BnqhVd5%2Bit2feaw%2BfG9b23NgvqnC54kE65FrupPUdNhtYZG5rzk0F%2BytBIiCjgtGpel3gW2s4pJYi4GO3iIf%2BnZ6nXiZDoL2Lu3wfV145F%2F7A23VtLWTdsIVATN0AVBUyh2%2FKEdk5pgtzD4JQWy359PKo1ptiCIuo8zGR29JbJ1boKt%2BpKwmixDpn%2F4B17XXC1c1B61Xq47IsZLXZuVp3mCaHmyurOOUwOVMRmak6NYpW3MSi9RHwvs2My4bqMnosxDgs0Kc%2FG8BnZYDFboGGq0Hixtwfh9OeR5rOLuLbuJoh98VLK0t%2B60WdY%2BnYxuNe8ZhqAM%2B7WRHC13r56bRczE8%2Fu%2Bw%2B4%2B2%2BwkMY3Vtt8QHXjsCMpA5f98%2BU4S32tXMfWlFazequ26SSiiTz4tUytzsFZEQgHFm3ddPl3YavG2FccMZy%2B7Q79zg5LxptlhQlICmkSfLV0r9qSMtSfDBlXrydg%2F5prkCTWdcSKIUz%2BHK5svcwzz6OVsVgrRujsjaB4VE%2Buhe06CoPPGJ%2Fb5o5kpO1%2FAzmwDUPTW9QNEanUPe5qsI6YOlvWrgnuAyX8LIB0wftbFMgZkLsm4t2L%2BYN1uSr0%2BmPlycATxwj3XnWta8rAtgV8D8XfinlCG0VTQzO%2BNIHWjC27DTIazOX3Qi7Lt25MPJ0sKokW8BoLS5hDfHFvgocgR5v4dwC3REFMBw%2FD0rTcYX4cdIy%2FNJY8IbkjQQXoZS67Lk4avU3Y7okbyRbRf3V%2BiwhJA%2BzwlPQWIbp0Boi5Dpe08hLVVeCi0RqxlyYOUcYT68cZBpGqjsCn4Z5%2B2ZpgQ%2B1Vlf1BHMtotBi1jcG63Yptw8dDjc8TbmmgpmT9F%2FsOXw4csMETjvPLgxrQXAqA2SkCizEDK0g6OPptcQCttxK1S3hZiUKbJwEEndgMB1UNXIJZ9oyJDUf6nY0cwhOPgEgofmlWDqCDGBaawRVYkLSjGolfaAyJSxfBExSt1dViYC4u4biApWCTPU7t7PuEuWcq1Pyk4GnTv80hCQElW%2FYnJg6CVnWXsOPWoyfR1ID4idC9NhT9sw6hEO5cKkcTVfeAQH8Ggy6T4lFIAQ%2BrIO4ot6iIWDCd71PHXydv4pZ5o4uAIq87SuGmCc0wQ2O9crhjTm37SCpolx8C0mKsQSqwk4FHod04ucc39c1DzL5S2v4758YFmRRUAAAAl%2FhtT14nsK66iPdc5%2F5xSHlx7c52cMIv0fJQ%2FhZVL22OqX%2FgifwcRP6clFietvzz0IAQbg84VLW%2FcTYV2wAAAAAAAA%3D%3D%22%20preserveAspectRatio%3D%22xMidYMid%20meet%22%2F%3E%3C%2Fsvg%3E" alt="" />
  </span>;
}
function NetworkPlanet() {
  const points = [[50,9],[72,15],[87,34],[82,64],[64,83],[35,86],[14,66],[10,38],[29,17],[48,48],[68,48],[34,61],[57,69]];
  const edges = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,0],[0,9],[9,10],[10,2],[9,11],[11,6],[9,12],[12,4],[8,11],[10,12]];
  return <div className="planet-wrap">
    <div className="planet-glow"/>
    <svg className="planet-svg" viewBox="0 0 100 100" role="img" aria-label="Terra com pontos conectados">
      <defs>
        <radialGradient id="ocean" cx="35%" cy="28%"><stop offset="0" stopColor="#39bdf2"/><stop offset=".65" stopColor="#08649f"/><stop offset="1" stopColor="#04244e"/></radialGradient>
        <clipPath id="earthClip"><circle cx="50" cy="50" r="43"/></clipPath>
      </defs>
      <circle cx="50" cy="50" r="46" fill="none" stroke="#1b8fc9" strokeOpacity=".25" strokeWidth=".6" strokeDasharray="1 2"/>
      <circle cx="50" cy="50" r="43" fill="url(#ocean)" stroke="#73d9ff" strokeWidth=".7"/>
      <g clipPath="url(#earthClip)" fill="#66bb75" stroke="#b1e68a" strokeWidth=".55">
        <path d="M13 29 20 20 31 19 37 24 44 23 47 29 42 35 35 36 31 44 24 47 20 41 14 39Z"/>
        <path d="m42 47 8-5 7 2 4 7-3 8-4 5-2 12-5 7-4-8 2-9-5-8Z"/>
        <path d="m65 23 8-5 10 4 5 8-6 5-7-4-7 1-6-4Z"/>
        <path d="m73 48 9-3 7 6-2 9-7 4-5-6Z"/>
        <path d="m17 58 5-3 3 5-4 4Z"/>
      </g>
      <g clipPath="url(#earthClip)" stroke="#9be8ff" strokeOpacity=".25" fill="none">
        <ellipse cx="50" cy="50" rx="18" ry="43"/><ellipse cx="50" cy="50" rx="33" ry="43"/>
        <path d="M8 50h84M13 34q37 13 74 0M13 66q37-13 74 0"/>
      </g>
      <g clipPath="url(#earthClip)" stroke="#75e4ff" strokeOpacity=".48" strokeWidth=".45">
        {edges.map(([a,b],i)=><line key={i} x1={points[a][0]} y1={points[a][1]} x2={points[b][0]} y2={points[b][1]}/>)}
      </g>
      <g clipPath="url(#earthClip)">
        {points.map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i%3===0?1.15:.72} fill="#b9f4ff" className="node-pulse" style={{animationDelay:`${i*.17}s`}}/>)}
      </g>
    </svg>
    <span className="orbit orbit-one"/><span className="orbit orbit-two"/>
    <span className="planet-spark spark-one"/><span className="planet-spark spark-two"/><span className="planet-spark spark-three"/>
  </div>;
}
function Header({ user, isAdmin, premiumEnabled, avatar, onLogin, onLogout, navigate }) {
  return <header className="topbar">
    <button className="brand" onClick={()=>navigate("home")}><Logo/><span>Satellit<span className="brand-mc">MC</span></span></button>
    <nav className="top-links"><button onClick={()=>navigate("home")}>Início</button><button onClick={()=>navigate("request")}>Adicionar servidor</button><button className="premium-nav" onClick={()=>window.open(`${window.location.origin}${window.location.pathname}#/premium`,"_blank","noopener,noreferrer")}><Crown size={14}/> Premium</button><a href={DISCORD} target="_blank" rel="noreferrer">Discord <ArrowUpRight size={14}/></a></nav>
    <div className="top-actions"><a className="discord-top" href={DISCORD} target="_blank" rel="noreferrer"><MessageCircle size={16}/> Entrar no Discord</a>
      <button className="avatar-button" title={user?"Perfil administrativo":"Entrar como administrador"} onClick={user?onLogout:onLogin}>
        {user && avatar ? <img src={avatar} alt="Perfil"/> : <UserRound size={19}/>}
      </button>
      <button className="mobile-menu" onClick={()=>navigate("request")}><Menu/></button>
    </div>
  </header>;
}
function Footer({ navigate }) {
  return <footer className="footer">
    <div className="footer-top"><div className="footer-brand"><Logo small/><div><b>Satellit MC</b><span>Um universo de servidores</span></div></div>
      <div className="footer-links"><button onClick={()=>navigate("request")}>Pedir adição</button><a href={DISCORD} target="_blank" rel="noreferrer">Suporte <ArrowUpRight size={13}/></a><a href={DISCORD} target="_blank" rel="noreferrer">Discord <ArrowUpRight size={13}/></a></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Satellit MC. Todos os direitos reservados.</span><span>Idealizado e desenvolvido por <b>GameWesly</b></span></div>
  </footer>;
}
function Modal({ children, onClose }) {
  return <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><section className="modal">
    <button className="modal-close" onClick={onClose}><X size={18}/></button>{children}
  </section></div>;
}
function isVideoBanner(url="") { return String(url).toLowerCase().split(/[?#]/)[0].endsWith(".mp4"); }
function BannerMedia({ url, alt }) { return isVideoBanner(url) ? <video src={url} aria-label={alt} autoPlay muted loop playsInline preload="metadata"/> : <img src={url} alt={alt}/>; }
function ServerCard({ server, onOpen }) {
  return <button className="server-card" onClick={()=>onOpen(server.id)}>
    <div className="server-art">{server.banner_url ? <BannerMedia url={server.banner_url} alt={`Banner de ${server.name}`}/> : <div className="card-art-fallback"><span className="art-orbit"/><Globe2 size={42}/></div>}
      <span className={`partner-badge ${server.partner_type}`}>{labelType[server.partner_type] || "Parceiro"}</span>
    </div>
    <div className="server-card-content"><div className="server-card-head">{server.logo_url?<img className="server-logo" src={server.logo_url} alt=""/>:<span className="server-logo logo-placeholder"><Globe2/></span>}
      <div className="server-card-title"><h3>{server.name}</h3><span>Servidor parceiro</span></div><ChevronRight className="card-arrow" size={18}/></div>
      <p>{server.description || "Conheça este servidor da rede Satellit."}</p>
      {server.ip && <div className="server-address"><span>IP</span><b>{server.ip}</b>{server.port && <><span>PORTA</span><b>{server.port}</b></>}</div>}
      <div className="tag-list">{(server.tags||[]).slice(0,3).map(t=><span key={t}>{t}</span>)}</div>
    </div>
  </button>;
}
function getRouteFromHash() {
  const hash = window.location.hash.slice(1);
  if (hash.startsWith("/server/")) return { page: "server", id: hash.split("/")[2] };
  if (hash === "/request") return { page: "request", id: null };
  if (hash === "/admin") return { page: "admin", id: null };
  if (hash === "/premium") return { page: "premium", id: null };
  return { page: "home", id: null };
}

function App() {
  const [route,setRoute] = useState(getRouteFromHash);
  const [servers,setServers] = useState([]);
  const [loading,setLoading] = useState(true);
  const [intro,setIntro] = useState(!sessionStorage.getItem("satellit-intro"));
  const [copied,setCopied] = useState(false);
  const [user,setUser] = useState(null);
  const [avatar,setAvatar] = useState("");
  const [isAdmin,setIsAdmin] = useState(false);
  const [premiumSettings,setPremiumSettings] = useState({enabled:false,pix_key:"",pix_name:"",card_url:"",other_instructions:""});
  const [premiumProducts,setPremiumProducts] = useState([]);
  const [premiumOrders,setPremiumOrders] = useState([]);
  const [selectedPremium,setSelectedPremium] = useState(null);
  const [orderSubmitted,setOrderSubmitted] = useState(false);
  const [orderForm,setOrderForm] = useState({bank_account_name:"",gmail:"",extra_fields:{},payment_method:"pix"});
  const [premiumForm,setPremiumForm] = useState({name:"",description:"",price:"",duration:""});
  const [editingPremium,setEditingPremium] = useState(null);
  const [loginOpen,setLoginOpen] = useState(false);
  const [loginBusy,setLoginBusy] = useState(false);
  const [loginError,setLoginError] = useState("");
  const [notice,setNotice] = useState("");
  const [adminView,setAdminView] = useState("servers");
  const [editing,setEditing] = useState(null);
  const [form,setForm] = useState({name:"",ip:"",port:"",description:"",logo_url:"",banner_url:"",discord_url:"",website_url:"",partner_type:"associado",added_at:new Date().toISOString().slice(0,10),tags:"",active:true});
  const [request,setRequest] = useState({server_name:"",discord_url:"",contact_email:"",message:""});
  const current = useMemo(()=>servers.find(s=>s.id===route.id),[servers,route.id]);

  const navigate = (page,id=null) => { setRoute({page,id}); window.scrollTo({top:0,behavior:"smooth"}); };
  useEffect(()=>{
    const onHash=()=>setRoute(getRouteFromHash());
    window.addEventListener("hashchange",onHash);
    return()=>window.removeEventListener("hashchange",onHash);
  },[]);
  useEffect(()=>{window.location.hash=route.page==="home"?"":route.page==="server"?`/server/${route.id}`:route.page==="request"?"/request":route.page==="premium"?"/premium":"/admin";},[route]);
  async function loadServers(){
    setLoading(true);
    const {data,error}=await supabase.from("servers").select("*").eq("active",true).order("added_at",{ascending:false});
    if(error)setNotice("Não foi possível carregar os servidores: "+error.message);
    setServers(data||[]);setLoading(false);
  }
  useEffect(()=>{loadServers();loadPremium();supabase.auth.getUser().then(async({data})=>{if(data.user){setUser(data.user);const {data:row}=await supabase.from("site_admins").select("avatar_url").eq("user_id",data.user.id).maybeSingle();setIsAdmin(!!row);setAvatar(row?.avatar_url||"");if(row)loadPremium();}});},[]);
  useEffect(()=>{if(intro){const t=setTimeout(()=>{setIntro(false);sessionStorage.setItem("satellit-intro","1");},2600);return()=>clearTimeout(t);}},[intro]);
  useEffect(()=>{if(notice){const t=setTimeout(()=>setNotice(""),4500);return()=>clearTimeout(t);}},[notice]);

  async function loadPremium(){const [{data:settings},{data:products},{data:orders}]=await Promise.all([supabase.from("premium_settings").select("*").eq("id",true).maybeSingle(),supabase.from("premium_products").select("*").order("created_at",{ascending:false}),supabase.from("premium_orders").select("*").order("created_at",{ascending:false})]);if(settings)setPremiumSettings(settings);setPremiumProducts(products||[]);setPremiumOrders(orders||[]);}
  async function savePremiumSettings(e){e.preventDefault();const {error}=await supabase.from("premium_settings").update({...premiumSettings,updated_at:new Date().toISOString()}).eq("id",true);if(error){setNotice("Erro ao salvar configurações: "+error.message);return;}setNotice("Configurações Premium salvas.");await loadPremium();}
  async function savePremiumProduct(e){e.preventDefault();const payload={name:premiumForm.name.trim(),description:premiumForm.description,price_cents:Math.round(Number(String(premiumForm.price).replace(",","."))*100),duration:premiumForm.duration,updated_at:new Date().toISOString()};const q=editingPremium?supabase.from("premium_products").update(payload).eq("id",editingPremium):supabase.from("premium_products").insert(payload);const {error}=await q;if(error){setNotice("Erro ao salvar VIP: "+error.message);return;}setPremiumForm({name:"",description:"",price:"",duration:""});setEditingPremium(null);await loadPremium();setNotice("VIP salvo.");}
  async function deletePremiumProduct(id){if(!confirm("Remover este VIP?"))return;const {error}=await supabase.from("premium_products").delete().eq("id",id);if(error)setNotice("Erro ao remover VIP: "+error.message);else{await loadPremium();setNotice("VIP removido.");}}
  async function submitPremiumOrder(e){e.preventDefault();const product=premiumProducts.find(p=>p.id===selectedPremium);if(!product)return;const payload={product_id:product.id,product_name:product.name,price_cents:product.price_cents,bank_account_name:orderForm.bank_account_name.trim(),gmail:orderForm.gmail.trim(),extra_fields:orderForm.extra_fields,payment_method:orderForm.payment_method,status:"pending"};const {error}=await supabase.from("premium_orders").insert(payload);if(error){setNotice("Não foi possível registrar o pedido: "+error.message);return;}setOrderSubmitted(true);setNotice("Pedido registrado! Faça o pagamento usando as instruções abaixo. A confirmação será manual.");setOrderForm({...orderForm,bank_account_name:"",gmail:"",extra_fields:{}});await loadPremium();}
  async function copyIp(){try{await navigator.clipboard.writeText(SERVER_IP);setCopied(true);setTimeout(()=>setCopied(false),1800);}catch{setNotice("Não foi possível copiar automaticamente.");}}
  async function doLogin(e){e.preventDefault();setLoginBusy(true);setLoginError("");try{const result=await adminSignIn(e.currentTarget.email.value,e.currentTarget.password.value);const {data}=await supabase.auth.getUser();setUser(data.user);setIsAdmin(true);setAvatar(result.avatar_url||"");setLoginOpen(false);await loadPremium();navigate("admin");setNotice("Acesso administrativo liberado.");}catch(err){setLoginError(err.message||"Falha ao entrar.");}finally{setLoginBusy(false);}}
  async function logout(){await supabase.auth.signOut();setUser(null);setIsAdmin(false);setAvatar("");navigate("home");setNotice("Sessão encerrada.");}
  async function saveServer(e){e.preventDefault();const payload={...form,tags:form.tags.split(",").map(t=>t.trim()).filter(Boolean),updated_at:new Date().toISOString()};delete payload.id;
    const query=editing?supabase.from("servers").update(payload).eq("id",editing.id):supabase.from("servers").insert(payload);
    const {error}=await query;if(error){setNotice("Erro ao salvar: "+error.message);return;}setEditing(null);setForm({name:"",ip:"",port:"",description:"",logo_url:"",banner_url:"",discord_url:"",website_url:"",partner_type:"associado",added_at:new Date().toISOString().slice(0,10),tags:"",active:true});await loadServers();setNotice("Servidor salvo com sucesso.");}
  function startEdit(s){setEditing(s);setForm({...s,tags:(s.tags||[]).join(", ")});window.scrollTo({top:0,behavior:"smooth"});}
  async function removeServer(id){if(!confirm("Deseja realmente remover este servidor da lista?"))return;const {error}=await supabase.from("servers").delete().eq("id",id);if(error)setNotice("Erro ao remover: "+error.message);else{await loadServers();setNotice("Servidor removido.");}}
  async function sendRequest(e){e.preventDefault();const {error}=await supabase.from("server_requests").insert(request);if(error){setNotice("Não foi possível enviar: "+error.message);return;}setRequest({server_name:"",discord_url:"",contact_email:"",message:""});setNotice("Solicitação enviada! Nossa equipe entrará em contato.");}
  async function uploadFile(e,key){const file=e.target.files?.[0];if(!file)return;const isVideo=file.type==="video/mp4"||file.name.toLowerCase().endsWith(".mp4");if(key==="banner_url"&&(file.type.startsWith("video/")&&!isVideo)){setNotice("Formato de vídeo não suportado. Envie um MP4.");e.target.value="";return;}if(key==="logo_url"&&isVideo){setNotice("Vídeos só podem ser usados como banner.");e.target.value="";return;}if(isVideo&&file.size>15*1024*1024){setNotice("Esse MP4 ultrapassa o limite atual de 15 MB. Comprima o vídeo ou envie um arquivo menor.");e.target.value="";return;}try{const url=await uploadServerImage(file);setForm(f=>({...f,[key]:url}));setNotice(isVideo?"Vídeo MP4 enviado com sucesso.":"Imagem enviada. GIFs animados são aceitos.");}catch(err){setNotice("Falha no envio do arquivo: "+(err.message||"erro desconhecido")+(err.statusCode?" (código "+err.statusCode+")":""));}finally{e.target.value="";}}

  return <div className="app-shell">
    {intro&&<div className="intro-screen"><div className="intro-stars"/><div className="intro-satellite"><Logo/></div><p>Conectando universos...</p></div>}
    <Header user={user} isAdmin={isAdmin} premiumEnabled={premiumSettings.enabled} avatar={avatar} onLogin={()=>setLoginOpen(true)} onLogout={logout} navigate={navigate}/>
    {route.page==="home"&&<main>
      <section className="hero">
        <div className="hero-stars"/><div className="hero-copy"><div className="eyebrow"><span className="live-dot"/> UMA REDE. VÁRIOS UNIVERSOS.</div>
          <h1>Um universo de<br/><span>servidores conectados.</span></h1>
          <p>Descubra comunidades, encontre novas aventuras e conecte-se a servidores que fazem parte do universo Satellit.</p>
          <div className="hero-actions"><button className="button-primary" onClick={copyIp}>{copied?<Check size={17}/>:<Copy size={17}/>} {copied?"IP copiado!":"Copiar IP do servidor"}</button><button className="button-ghost" onClick={()=>document.getElementById("partners")?.scrollIntoView({behavior:"smooth"})}>Explorar servidores <ArrowDown size={16}/></button></div>
          <div className="ip-line"><span className="ip-indicator"/> {SERVER_IP} <span>JAVA + BEDROCK</span></div>
        </div>
        <NetworkPlanet/>
        <div className="hero-bottom"><span>DESCUBRA NOVOS MUNDOS</span><span>SCROLL PARA EXPLORAR <ArrowDown size={13}/></span></div>
      </section>
      <section className="intro-strip"><div className="strip-icon"><Globe2/></div><div><span className="section-kicker">SOBRE A REDE</span><h2>Um ponto de encontro para comunidades.</h2></div><p>O Satellit conecta servidores e jogadores em um só lugar. Explore projetos, conheça novas comunidades e encontre seu próximo destino.</p></section>
      <section className="partners-section" id="partners"><div className="section-heading"><div><span className="section-kicker">EXPLORE O UNIVERSO</span><h2>Servidores parceiros<span className="cyan-dot">.</span></h2><p>Comunidades que fazem parte da nossa rede.</p></div><button className="text-link" onClick={()=>navigate("request")}>Como participar <ArrowUpRight size={15}/></button></div>
        {loading?<div className="empty-state"><div className="loader"/><p>Carregando servidores...</p></div>:servers.length===0?<div className="empty-state"><div className="empty-orbit"><Globe2/></div><h3>Novos mundos em órbita</h3><p>Os servidores parceiros aparecerão aqui em breve.</p><button className="button-outline" onClick={()=>navigate("request")}>Como adicionar meu servidor <ArrowRight size={15}/></button></div>:
          <div className="server-grid">{servers.map(s=><ServerCard key={s.id} server={s} onOpen={id=>navigate("server",id)}/>)}</div>}
      </section>
      <section className="join-banner"><div className="join-glow"/><div><span className="section-kicker">FAÇA PARTE DA REDE</span><h2>Seu servidor pode estar<br/>entre os próximos.</h2><p>Conheça os critérios para entrar na lista de parceiros Satellit.</p></div><button className="button-primary" onClick={()=>navigate("request")}>Pedir adição <ArrowUpRight size={16}/></button></section>
    </main>}
    {route.page === "premium" ? (
      <main className="inner-page premium-page">
        {!premiumSettings.enabled ? (
          <div className="empty-state">
            <LockKeyhole size={38}/>
            <h2>Área Premium fechada</h2>
            <p>Esta área está temporariamente indisponível.</p>
            <button className="button-primary" onClick={()=>navigate("home")}>Voltar ao início</button>
          </div>
        ) : (
          <>
            <div className="premium-page-heading">
              <span className="section-kicker">SATELLIT MC · LOJA</span>
              <h1>Área <span>Premium</span></h1>
              <p>Escolha um benefício e envie seu pedido. Cada compra é cobrada uma única vez, sem renovação automática.</p>
            </div>
            <div className="premium-public-grid">
              {premiumProducts.filter(p=>p.active).map(p=>(
                <article className="premium-product-card" key={p.id}>
                  <Crown size={25}/>
                  <h2>{p.name}</h2>
                  <p>{p.description}</p>
                  <strong>R$ {(p.price_cents/100).toFixed(2).replace(".",",")}</strong>
                  <small>{p.duration||"Duração a combinar"}</small>
                  <button className="button-primary full" onClick={()=>{
                    setSelectedPremium(p.id);
                    setOrderSubmitted(false);
                    setOrderForm({bank_account_name:"",gmail:"",extra_fields:{},payment_method:premiumSettings.pix_enabled!==false?"pix":premiumSettings.card_enabled?"card":"other"});
                  }}>Solicitar compra</button>
                </article>
              ))}
            </div>
            {selectedPremium ? (
              <section className="admin-panel premium-order-form">
                <div className="panel-heading">
                  <h2>Dados para o pedido</h2>
                  <button className="text-link" onClick={()=>setSelectedPremium(null)}>Cancelar</button>
                </div>
                <form className="admin-form" onSubmit={submitPremiumOrder}>
                  <label>Nome da conta do banco<input required maxLength="120" value={orderForm.bank_account_name} onChange={e=>setOrderForm({...orderForm,bank_account_name:e.target.value})} placeholder="Nome que aparece na conta"/></label>
                  <label>Gmail<input required type="email" pattern=".+@gmail\.com" title="Use um endereço @gmail.com" maxLength="254" value={orderForm.gmail} onChange={e=>setOrderForm({...orderForm,gmail:e.target.value})} placeholder="seuemail@gmail.com"/></label>
                  {(premiumSettings.order_fields||[]).map(field=>(
                    <label key={field.id}>{field.label}<input required={!!field.required} type={field.type||"text"} value={orderForm.extra_fields[field.id]||""} onChange={e=>setOrderForm({...orderForm,extra_fields:{...orderForm.extra_fields,[field.id]:e.target.value}})}/></label>
                  ))}
                  <label>Forma de pagamento
                    <select required value={orderForm.payment_method} onChange={e=>setOrderForm({...orderForm,payment_method:e.target.value})}>
                      {premiumSettings.pix_enabled!==false&&<option value="pix">PIX</option>}
                      {premiumSettings.card_enabled&&<option value="card">Cartão</option>}
                      {premiumSettings.other_enabled&&<option value="other">Outro</option>}
                    </select>
                  </label>
                  <button className="button-primary full" type="submit">Registrar pedido (cobrança única) <ArrowRight size={16}/></button>
                </form>
                {orderSubmitted ? (
                  <div className="premium-payment-info">
                    {orderForm.payment_method==="pix"&&premiumSettings.pix_key&&<p><b>PIX:</b> {premiumSettings.pix_key}{premiumSettings.pix_name?(" · "+premiumSettings.pix_name):""}</p>}
                    {orderForm.payment_method==="card"&&premiumSettings.card_url&&<a className="button-outline full" href={premiumSettings.card_url} target="_blank" rel="noreferrer"><CreditCard size={15}/> Abrir pagamento com cartão</a>}
                    {orderForm.payment_method==="other"&&<p>{premiumSettings.other_instructions}</p>}
                  </div>
                ) : null}
              </section>
            ) : null}
          </>
        )}
      </main>
    ) : null}
    {route.page==="server"&&<main className="inner-page"><button className="back-link" onClick={()=>navigate("home")}><ArrowLeft size={16}/> Voltar aos servidores</button>
      {!current?<div className="empty-state"><h2>Servidor não encontrado</h2><button className="button-outline" onClick={()=>navigate("home")}>Voltar ao início</button></div>:<>
        <div className="detail-banner">{current.banner_url?<BannerMedia url={current.banner_url} alt={`Banner ${current.name}`}/>:<div className="detail-banner-fallback"><NetworkPlanet/></div>}<span className={`partner-badge ${current.partner_type}`}>{labelType[current.partner_type]||"Parceiro"}</span></div>
        <div className="detail-heading">{current.logo_url?<img src={current.logo_url} alt=""/>:<span className="detail-logo"><Globe2/></span>}<div><span className="section-kicker">SERVIDOR DA REDE SATELLIT</span><h1>{current.name}</h1><p>Na lista desde {new Date(current.added_at+"T12:00:00").toLocaleDateString("pt-BR")}</p></div></div>
        <div className="detail-grid"><article className="detail-description"><span className="section-kicker">SOBRE O SERVIDOR</span><h2>Conheça este universo.</h2><p>{current.description||"Este servidor faz parte da rede Satellit. Entre no Discord para conhecer a comunidade e descobrir mais."}</p><div className="tag-list">{(current.tags||[]).map(t=><span key={t}>{t}</span>)}</div></article>
          <aside className="detail-info">{current.ip && <><div className="info-row"><span>IP</span><b>{current.ip}</b></div>{current.port && <div className="info-row"><span>Porta</span><b>{current.port}</b></div>}</>}<div className="info-row"><span>Categoria</span><b>{labelType[current.partner_type]||"Parceiro"}</b></div><div className="info-row"><span>Adicionado em</span><b>{new Date(current.added_at+"T12:00:00").toLocaleDateString("pt-BR")}</b></div><a className="button-primary full" href={current.discord_url} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Entrar no Discord</a>
            {current.website_url?<a className="button-outline full" href={current.website_url} target="_blank" rel="noreferrer">Visitar site oficial <ExternalLink size={15}/></a>:<p className="no-website">Este servidor não possui um site próprio.</p>}
          </aside></div>
      </>}
    </main>}
    {route.page==="request"&&<main className="inner-page request-page"><div className="request-icon"><Rocket/></div><span className="section-kicker">ENTRE PARA A REDE</span><h1>Quer adicionar seu servidor?</h1><p className="request-lead">A adição de servidores neste site acontece de duas maneiras: caso seu servidor seja um dos mais procurados ou seja um dos nossos parceiros associados, patrocinadores ou tenha adquirido uma posição.</p><div className="request-callout"><Sparkles/><div><b>Deseja mais detalhes?</b><span>Entre em contato conosco pelo Discord para conversar sobre as possibilidades.</span></div></div>
      <a className="button-primary" href={DISCORD} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Falar com a equipe no Discord <ArrowUpRight size={16}/></a>
      <div className="request-divider"><span>OU ENVIE UMA SOLICITAÇÃO</span></div>
      <form className="request-form" onSubmit={sendRequest}><label>Nome do servidor<input required value={request.server_name} onChange={e=>setRequest({...request,server_name:e.target.value})} placeholder="Nome da sua comunidade"/></label><label>Discord do servidor<input value={request.discord_url} onChange={e=>setRequest({...request,discord_url:e.target.value})} placeholder="https://discord.gg/..."/></label><label>E-mail para contato<input type="email" value={request.contact_email} onChange={e=>setRequest({...request,contact_email:e.target.value})} placeholder="voce@email.com"/></label><label>Conte um pouco sobre o servidor<textarea value={request.message} onChange={e=>setRequest({...request,message:e.target.value})} placeholder="Versão, modalidade, diferenciais..." rows="4"/></label><button className="button-primary" type="submit">Enviar solicitação <ArrowRight size={16}/></button></form>
    </main>}
    {route.page==="admin"&&<main className="inner-page admin-page">{!isAdmin?<div className="empty-state"><Shield size={38}/><h2>Área administrativa</h2><p>Entre pela opção de perfil no topo da página.</p><button className="button-primary" onClick={()=>setLoginOpen(true)}>Entrar</button></div>:<>
      <div className="admin-heading"><div><span className="section-kicker">PAINEL PRIVADO</span><h1>Gerenciar servidores</h1><p>Adicione, edite e organize os parceiros da rede.</p></div><button className="button-outline" onClick={logout}><LogOut size={16}/> Sair</button></div>
      <div className="admin-tabs"><button className={adminView==="servers"?"active":""} onClick={()=>setAdminView("servers")}>Servidores</button><button className={adminView==="requests"?"active":""} onClick={()=>setAdminView("requests")}>Solicitações</button><button className={adminView==="premium"?"active":""} onClick={()=>{setAdminView("premium");loadPremium();}}>Premium</button><button className={adminView==="orders"?"active":""} onClick={()=>{setAdminView("orders");loadPremium();}}>Pedidos</button></div>
      {adminView==="servers"&&<div className="admin-layout"><section className="admin-panel"><div className="panel-heading"><h2>{editing?"Editar servidor":"Adicionar servidor"}</h2>{editing&&<button className="text-link" onClick={()=>{setEditing(null);setForm({name:"",ip:"",port:"",description:"",logo_url:"",banner_url:"",discord_url:"",website_url:"",partner_type:"associado",added_at:new Date().toISOString().slice(0,10),tags:"",active:true});}}>Cancelar</button>}</div>
        <form className="admin-form" onSubmit={saveServer}><label>Nome<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Descrição<textarea rows="4" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label>
           <div className="two-fields"><label>IP do servidor<input required value={form.ip||""} onChange={e=>setForm({...form,ip:e.target.value})} placeholder="exemplo.com ou 123.123.123.123"/></label><label>Porta<input required type="number" min="1" max="65535" step="1" value={form.port||""} onChange={e=>setForm({...form,port:e.target.value})} placeholder="25565"/></label></div>
          <div className="two-fields"><label>Categoria<select value={form.partner_type} onChange={e=>setForm({...form,partner_type:e.target.value})}><option value="associado">Associado</option><option value="patrocinador">Patrocinador</option><option value="pego">Pego</option></select></label><label>Data de entrada<input type="date" value={form.added_at} onChange={e=>setForm({...form,added_at:e.target.value})}/></label></div>
          <label>Discord (link)<input required type="url" value={form.discord_url} onChange={e=>setForm({...form,discord_url:e.target.value})} placeholder="https://discord.gg/..."/></label><label>Site próprio (opcional)<input type="url" value={form.website_url||""} onChange={e=>setForm({...form,website_url:e.target.value})} placeholder="https://..."/></label>
          <label>URL da logo<input value={form.logo_url||""} onChange={e=>setForm({...form,logo_url:e.target.value})} placeholder="URL da imagem ou envie abaixo"/></label><label className="upload-field"><span><UploadCloud size={15}/> Enviar logo (PNG, JPG, WEBP)</span><input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" onChange={e=>uploadFile(e,"logo_url")}/></label>
          <label>URL do banner<input value={form.banner_url||""} onChange={e=>setForm({...form,banner_url:e.target.value})} placeholder="URL do banner ou envie abaixo"/></label><label className="upload-field"><span><UploadCloud size={15}/> Enviar banner (GIF ou vídeo MP4)</span><input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml,video/mp4,.mp4" onChange={e=>uploadFile(e,"banner_url")}/></label>
          <label>Tags (separadas por vírgula)<input value={form.tags} onChange={e=>setForm({...form,tags:e.target.value})} placeholder="Survival, RPG, PvP"/></label><label className="check-line"><input type="checkbox" checked={form.active} onChange={e=>setForm({...form,active:e.target.checked})}/> Visível na página pública</label>
          <button className="button-primary full" type="submit">{editing?"Salvar alterações":"Adicionar à lista"} <Check size={16}/></button>
        </form></section>
        <section className="admin-panel"><div className="panel-heading"><h2>Na lista ({servers.length})</h2><button className="icon-action" onClick={loadServers}><Zap size={16}/></button></div>
          <div className="admin-server-list">{servers.map(s=><div className="admin-server" key={s.id}><div className="admin-server-main">{s.logo_url?<img src={s.logo_url} alt=""/>:<span><Globe2/></span>}<div><b>{s.name}</b><small>{labelType[s.partner_type]}{s.ip ? ` · ${s.ip}${s.port ? ":"+s.port : ""}` : ""}</small></div></div><div className="admin-actions"><button title="Editar" onClick={()=>startEdit(s)}><Pencil size={15}/></button><button title="Remover" onClick={()=>removeServer(s.id)}><Trash2 size={15}/></button></div></div>)}</div>
        </section></div>}
      {adminView==="requests"&&<RequestsPanel/>}
      {adminView==="orders"&&<section className="admin-panel"><div className="panel-heading"><h2>Pedidos Premium ({premiumOrders.length})</h2><button className="icon-action" onClick={loadPremium}><Zap size={16}/></button></div><div className="requests-list">{premiumOrders.length===0?<p>Nenhum pedido recebido.</p>:premiumOrders.map(o=><article key={o.id}><div><b>{o.product_name} · R$ {(o.price_cents/100).toFixed(2).replace(".",",")}</b><small>{new Date(o.created_at).toLocaleString("pt-BR")}</small></div><p><b>Conta bancária:</b> {o.bank_account_name}<br/><b>Gmail:</b> {o.gmail}<br/><b>Pagamento:</b> {o.payment_method==="pix"?"PIX":o.payment_method==="card"?"Cartão":"Outro"}<br/><b>Outras informações:</b> {JSON.stringify(o.extra_fields||{})}</p><div><b>Status: {o.status==="paid"?"Pago":o.status==="cancelled"?"Cancelado":"Pendente"}</b><select value={o.status} onChange={async e=>{const {error}=await supabase.from("premium_orders").update({status:e.target.value}).eq("id",o.id);if(error)setNotice("Erro ao atualizar pedido: "+error.message);else loadPremium();}}><option value="pending">Pendente</option><option value="paid">Pago</option><option value="cancelled">Cancelado</option></select></div></article>)}</div></section>}
      {adminView==="premium"&&<div className="premium-admin">
        <section className="admin-panel premium-toggle-panel"><div><span className="section-kicker">CONTROLE DA ÁREA</span><h2>Área Premium</h2><p>Enquanto estiver fechada, a página Premium não poderá ser aberta.</p></div><label className="premium-switch"><input type="checkbox" checked={!!premiumSettings.enabled} onChange={async e=>{const next={...premiumSettings,enabled:e.target.checked};setPremiumSettings(next);const {error}=await supabase.from("premium_settings").update({enabled:next.enabled,updated_at:new Date().toISOString()}).eq("id",true);if(error){setPremiumSettings(premiumSettings);setNotice("Não foi possível alterar o acesso: "+error.message);}else setNotice(next.enabled?"Área Premium aberta.":"Área Premium fechada.");}}/><span>{premiumSettings.enabled?"Aberta":"Fechada"}</span></label></section>
        <div className="admin-layout"><section className="admin-panel"><div className="panel-heading"><h2>Formas de pagamento</h2><Wallet size={18}/></div><form className="admin-form" onSubmit={savePremiumSettings}>
          <label>Chave PIX<input value={premiumSettings.pix_key||""} onChange={e=>setPremiumSettings({...premiumSettings,pix_key:e.target.value})} placeholder="Chave PIX para receber"/></label>
          <label>Nome do titular do PIX<input value={premiumSettings.pix_name||""} onChange={e=>setPremiumSettings({...premiumSettings,pix_name:e.target.value})} placeholder="Nome que aparecerá para conferência"/></label>
          <label>Link para pagamento com cartão<input type="url" value={premiumSettings.card_url||""} onChange={e=>setPremiumSettings({...premiumSettings,card_url:e.target.value})} placeholder="Link gerado no seu provedor de pagamento"/></label>
          <label className="check-line"><input type="checkbox" checked={premiumSettings.pix_enabled!==false} onChange={e=>setPremiumSettings({...premiumSettings,pix_enabled:e.target.checked})}/> Aceitar PIX</label><label className="check-line"><input type="checkbox" checked={!!premiumSettings.card_enabled} onChange={e=>setPremiumSettings({...premiumSettings,card_enabled:e.target.checked})}/> Aceitar cartão</label><label className="check-line"><input type="checkbox" checked={!!premiumSettings.other_enabled} onChange={e=>setPremiumSettings({...premiumSettings,other_enabled:e.target.checked})}/> Aceitar outras formas</label><label>Outras formas / instruções<textarea rows="4" value={premiumSettings.other_instructions||""} onChange={e=>setPremiumSettings({...premiumSettings,other_instructions:e.target.value})} placeholder="Ex.: instruções de transferência ou contato"/></label><div className="order-fields-config"><div className="panel-heading"><h3>Informações adicionais do comprador</h3><button type="button" className="button-outline" onClick={()=>setPremiumSettings({...premiumSettings,order_fields:[...(premiumSettings.order_fields||[]),{id:crypto.randomUUID(),label:"Nova informação",required:false,type:"text"}]})}><Plus size={14}/> Adicionar campo</button></div>{(premiumSettings.order_fields||[]).map((field,index)=><div className="order-field-row" key={field.id||index}><input aria-label="Nome do campo" value={field.label} onChange={e=>setPremiumSettings({...premiumSettings,order_fields:premiumSettings.order_fields.map((f,i)=>i===index?{...f,label:e.target.value}:f)})}/><select aria-label="Tipo" value={field.type||"text"} onChange={e=>setPremiumSettings({...premiumSettings,order_fields:premiumSettings.order_fields.map((f,i)=>i===index?{...f,type:e.target.value}:f)})}><option value="text">Texto</option><option value="email">E-mail</option><option value="number">Número</option></select><label className="check-line"><input type="checkbox" checked={!!field.required} onChange={e=>setPremiumSettings({...premiumSettings,order_fields:premiumSettings.order_fields.map((f,i)=>i===index?{...f,required:e.target.checked}:f)})}/> Obrigatório</label><button type="button" className="icon-action" title="Remover campo" onClick={()=>setPremiumSettings({...premiumSettings,order_fields:premiumSettings.order_fields.filter((_,i)=>i!==index)})}><Trash2 size={14}/></button></div>)}</div>
          <button className="button-primary full" type="submit">Salvar pagamentos <Check size={16}/></button>
        </form><p className="payment-warning">Use somente chaves públicas de recebimento e links de checkout. Nunca coloque senhas, tokens secretos ou dados de cartão aqui.</p></section>
        <section className="admin-panel"><div className="panel-heading"><h2>{editingPremium?"Editar VIP":"Cadastrar VIP"}</h2></div><form className="admin-form" onSubmit={savePremiumProduct}>
          <label>Nome do VIP<input required value={premiumForm.name} onChange={e=>setPremiumForm({...premiumForm,name:e.target.value})} placeholder="VIP Diamante"/></label>
          <label>Descrição<textarea rows="3" value={premiumForm.description} onChange={e=>setPremiumForm({...premiumForm,description:e.target.value})} placeholder="Benefícios incluídos"/></label>
          <div className="two-fields"><label>Preço (R$)<input required type="number" min="0" step="0.01" value={premiumForm.price} onChange={e=>setPremiumForm({...premiumForm,price:e.target.value})} placeholder="19,90"/></label><label>Duração<input value={premiumForm.duration} onChange={e=>setPremiumForm({...premiumForm,duration:e.target.value})} placeholder="30 dias"/></label></div>
          <button className="button-primary full" type="submit">{editingPremium?"Salvar VIP":"Adicionar VIP"} <Plus size={16}/></button>
          {editingPremium&&<button className="button-outline full" type="button" onClick={()=>{setEditingPremium(null);setPremiumForm({name:"",description:"",price:"",duration:""});}}>Cancelar edição</button>}
        </form></section></div>
        <section className="admin-panel premium-products-panel"><div className="panel-heading"><h2>VIPs cadastrados ({premiumProducts.length})</h2><button className="icon-action" onClick={loadPremium}><Zap size={16}/></button></div><div className="admin-server-list">{premiumProducts.map(p=><div className="admin-server" key={p.id}><div className="admin-server-main"><span><Crown/></span><div><b>{p.name}</b><small>R$ {(p.price_cents/100).toFixed(2).replace(".",",")} · {p.duration||"Sem duração definida"} · {p.active?"Ativo":"Inativo"}</small></div></div><div className="admin-actions"><button title="Editar" onClick={()=>{setEditingPremium(p.id);setPremiumForm({name:p.name,description:p.description||"",price:(p.price_cents/100).toFixed(2),duration:p.duration||""});}}><Pencil size={15}/></button><button title="Remover" onClick={()=>deletePremiumProduct(p.id)}><Trash2 size={15}/></button></div></div>)}</div></section>
      </div>}
    </>}</main>}
    <Footer navigate={navigate}/>
    {loginOpen&&<Modal onClose={()=>setLoginOpen(false)}><div className="login-icon"><Shield/></div><span className="section-kicker">ACESSO RESTRITO</span><h2>Área administrativa</h2><p>Entre com seu e-mail e senha de administrador.</p><form className="login-form" onSubmit={doLogin}><label>E-mail<input name="email" type="email" required placeholder="seu@email.com" autoComplete="username"/></label><label>Senha<input name="password" type="password" required placeholder="Sua senha" autoComplete="current-password"/></label>{loginError&&<div className="form-error">{loginError}</div>}<button className="button-primary full" disabled={loginBusy}>{loginBusy?"Verificando...":"Entrar"} <ArrowRight size={16}/></button></form><small className="login-note">Acesso disponível somente para contas autorizadas.</small></Modal>}
    {notice&&<div className="toast"><Check size={16}/>{notice}<button onClick={()=>setNotice("")}><X size={14}/></button></div>}
  </div>;
}
function RequestsPanel(){
  const [items,setItems]=useState([]);const [busy,setBusy]=useState(true);
  useEffect(()=>{supabase.from("server_requests").select("*").order("created_at",{ascending:false}).then(({data})=>{setItems(data||[]);setBusy(false);});},[]);
  return <div className="requests-list">{busy?<p>Carregando...</p>:items.length===0?<p>Nenhuma solicitação recebida.</p>:items.map(r=><article key={r.id}><div><b>{r.server_name}</b><small>{new Date(r.created_at).toLocaleString("pt-BR")}</small></div>{r.discord_url&&<a href={r.discord_url} target="_blank" rel="noreferrer">Discord <ExternalLink size={13}/></a>}{r.contact_email&&<a href={`mailto:${r.contact_email}`}>{r.contact_email}</a>}{r.message&&<p>{r.message}</p>}</article>)}</div>;
}
createRoot(document.getElementById("root")).render(<App/>);
