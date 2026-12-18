import {useLocation,useNavigate} from '@tanstack/react-router';
export function usePathname(){return useLocation().pathname}
export function useSearchParams(){const l=useLocation();return new URLSearchParams(l.searchStr)}
export function useRouter(){const navigate=useNavigate();return {push:to=>navigate({to}),replace:to=>navigate({to,replace:true}),refresh:()=>window.location.reload()}}
