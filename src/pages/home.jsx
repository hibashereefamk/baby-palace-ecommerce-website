import "./Carousel.css";
import { Link,useNavigate} from "react-router-dom";
import Footer from "./Footer";

function Home() {
  
  const Navigate=useNavigate();
  const movetoproducts=(category)=>{
    Navigate('/products',{state:{category}});
  }

  return (
    <div style={{width:"100vw",height:"100vh"}} >
    <div className="carousel">
      <div className="carousel-track" >
       <Link to={"/products"}><img src="img1.png" alt="1" /></Link>
        <Link to={"/products"}><img src="img3.png" alt="3"/></Link>
        <Link to={"/products"}><img src="img2.png" alt="2" /></Link>
        
      </div>
      <div style={{display:"flex",justifyContent:"space-around"}}  >
        <div onClick={()=>movetoproducts('Toys & Gifts')}><h4 >Toys & Gifts</h4><img src="https://th.bing.com/th/id/OIP.-Ivm8n1Lqnjy1fpia8gIzgHaHa?w=197&h=197&c=7&r=0&o=7&pid=1.7&rm=3" alt="img1"style={imgstyle} /></div>
        <div onClick={()=>movetoproducts('Nursery & Decor')}><h4 >Nursery & Decor</h4><img src="data:image/webp;base64,UklGRlAXAABXRUJQVlA4IEQXAAAwagCdASoEAbQAPp1Cm0qlo6IkqdKc8LATiU238YFhx2pdUzCi38t2ach/Ib4vkp73ltvgHw/9169twN5tfNK9MG9Z71lP7uqud9hb+M3Pf+B4YzKYdnKP+taEvOF+5/9rpmPAt+8ejj1PvRrPtjOFkhvgIt928kY5Pt57CapNqYRRee9dh/9cXJ/ojLLkYliHu5pk2b2jpf6qwM1nVnj+T7zePagYYKS8rQ3p+YbKwtoCoZA/DV1+70Qw80AVf5O0EXq+lt68cMr5xIP9hs2Qy2ez8Z4JsL+faUm+dBUo90ePDmkhTh0UsFQD0vV6RGK8bhS8U8gx0ALbwC4eCpP+1NWBFtlQOvpR1jplcV/0RL61d1naxTbZFyp7lknIVqHSd3fEaB3a9P0xIS1VXE2NgNC4uMWXl4j7kJyp5gKLGn04Pc724HbWRlP4WqyTVKRwzola6gDcb9TYuBBuDOWhFBTva6RAi+o5GYSSrnLVFj1juN43xUlHEWLw2uE9bup31hgNe5BtsB5ZeFtr1TPuWz64y5W+feos0czIFDW3sAlzH1q3fQSbOifKNTfWldknpMGB2xK3mmqJrTmTd6WymIVpi5LjNLRquyXHfSMisjx8B8/T2UfpziaDjipy0z7EiOG6aSfdM0ZHvGzyuiuCww6ij1nimIDFFXNErCmi/8uHMZhKW6o7a3PA7t8nbNZTpZPRwgIU5bTL/6r1xx65caC6AYeO1s0uQnTnhWDcIPiFwVK85FFu16nl1EoqRUzP/emtb9jFdy4xZxREi68hO/6XzXvbQjCAzk23WTLxTmt1dw8Vns3KYwtKIdVsT6/3MnFb6nHotPCTdAIKk5ozGcHSv9VW2YJbY3JYHJG7eonhEfSBYQL09fqa4PXvQTi1b7WJdN+Qi9MpPRU7trPXJKjyc3Hft8jHqBIRBg3Kc0Wb0h8sZGxJv4+Fmd9dR3cMYKx5R0kagl5nA+A6KT0xu0WUEXr+kkiolsWf1jUo2/RBzhxuvnjHLbKinm137JLHPs51nzrLG2P+FB9Ml8H9kuWa2LaTWtQNSBk61YYgd7U3dvUB19HzuQQgFgF0rN1xW9sHfm0a5KIx8SFkDOLmCmqqr54dTyI06ZCRKZBXy1a0ws5qB5n70ggA/vwjlBxXegRIskqS++dvhoOYhCgUSehS7+dAgCJKYaHt9gjOLMmUsHf71Pjf3oXqOSb3D4ebIkC6pzbT4Zhl2tkevzDi+j+J6bvr9yBWr8IWDzrv55zvjyva4/SpNXomUAXwdr06pxwz/f8M3Jj+t187Y8EMPYu+k5j4CUluKWjdZ+zDgAhnAB6Dcjpd6EQwvsDQIWeStsL2Frk5JN8parGJ/orIdl6G1OBUUD1mXz3w8qYoMcEiYeTkLrkBjAV1tVdzgBxSW6NVHy1EbMGIrEboCCIDfjOsqkSE0HHJeFQsvvWzttjtPlIW41zuR0NnOPJyel6wXV4B27WhL1vmIs0864EAVbnuQGh3m1QCTWLyIhHBpl2htW7Wcg7chh0JOi1Hsu3tP5XIPqgOb4uUh+OVm1XOPO4yJky3qZFVgpKGprc2kFKFFZjSUkpcO1TOEE/1zf22piWgmFNLsChrj55Cb01ocAbpG2xJW3Untx/Hojrlh4Erjt6S4PtfgtdvJi84nnfTLCfIuno4gLXTmBLe92h8Hd+y+MDzECYUeoMQ90GiXEQDOpetxWd2JeLUmVxeOLcdSUKjh6NIbKkgMH8cx80kkoDGzHG3wRu4wQ28K1/hzrv/d/BAMWB1mWGW7j9B6K7Rct9BzHJoukKgHMlbJDS2zOAZPpSSJEReSF22X3CH69qPHgcHyuv79VTJ1gAPyPhHBdASRPCML0C93+ZDlmsGkQJb5XG75VpAz5ffBB2soGrUlj1mZ3mDCGI7Xgq7Qr731Bf8503k/LutgOe7qTJj3W4pRssOqjpTEaf7h1OtWMjSGY1MQ4/k7RSJE91Puot7kW9p5MgSO5xCKJc/PttmtTQL3JcycPTa557dnu9qOUkBWD6uW8ExrBnL6oipqS6PAwO/IAYv9XlKzdyJ8v9BP7ih4PHXMHRQBXPA5gzsfHbtYlvfBwkppz5fdYcYX4zaqTS01yeCQP+WaQnEWPkWIoUSTju4/QteBOt0qH17xRqPP3i8m0Of1s6Oeyz/v3BjwILh71rj1H4aONAvlNtI4gJRmDz66FsUQklYcy/h/H0hBM9Er4SaTWJZ1aaiKc+RNRkyb/B49HOoxc8064Dpz+09EbETwY0TKku90Bh+vxJ3GehVeNreFMpLzgTPnDMExTHbe9267hOtvXgGF7hyfCB1SZJoBEM4B/KQVjWPzpA0UXWKQnLTuoip61IuYQaw3Zc1Ab0c6OvHs64lqi+MekHIzGE8DGAgiqgkKoYYTvZ2xoEvLsX+gQMR9i9fcJXbnnn5INs/V90HnsbpvA1xIFyhGnymMvI1b8D0X6GQv3slNe3L7a3i3iGHzXkigbijiW0Aqv6U0yC0vgbrkNhDom2WkjaA/73/+HFyfxg7xGmNTNSmBHKeKCpqkHz9ADMJe3zdmUHT7jcPghiIUcziPUm9XlhXKbLacxrwnoKrVP/9+eGQPHer9GS6nJ7jaLdgiaJbL+5YibJGToLDAarh+6+UyF8dlmIvQW8AGs/DPO/sRJXrXuWtKOtLWiOW7eiEMYiTxgw0x0FvbwYa33OEs0j8sa9PSe5173jO+LlhGwzWoZUHD3TvXV7tag0cUEjun7ZfDFrA3GlB4JMN8nqW5Z0kjpLMCpv9Jxz7ddmnkrpYr5ZNMOdMB6N0XyxiXD2hZT72HAeY0zy2BdUBLcKke5xHMgi+AILg0m52zUUfy0/p/G2STbxTd4zfWg4InNPwublNsi4J1GjWIf6b2q7DCCQA8NJMaxtP5h/nWI8vzAwjEWS9H/TY2NKGKiLCwj1TZt8wv1LmWmnACaYZctieR22Mg9TfvSimRWv4OliX5zRqFpuetcXWjarFui9wFj0rc1PdOaJbuFFOEZ5PZxpu6d3O9qBZMuDTfhwbK5FPqKQ30DAiRFtzXJawCSDBqSBqKgy6Lu+Xd/AboaS+wO7zSsyOGdq+1RzuMN0I2X8ZUrQKTmowuuYyw7ZibDP0kLRrSDZ3JdBFTD8Ba8s7VsRgFl3hdrNznnzh/DLkguiJHPvsTPDiI4xMIrTrYjEVYroyzi4aYOYJzYnClhdGWyHr9WnxHmz2ONf600m0ziyLmxbxQJDAl1uE3xwYxkRyAwFxuPoFznOqzoMytDuVftiqbb3j9+LPiZPySJbpCoawApXAKlOPRhzBRFj3cWrLipxXv7hSf+1WiD1j/OYL46o6SlZbycSKATqKGbUy/pM48urW+jCfVvUP3YRMsYLDQD9iI8j+DERYF8iyyPics9kylBMa4Kb0/vUARRHdijRcVcBTOkwIqbkzsCHYbj1xuTLNRS2qdUy/k+3bVmr2d3IiwNNLDQQmIMhMJsXKyJ2/c2JJiilRR9zMGKujxKMqYHeonP7aCZ1Useup2ZjsKeD5IrsSwTN4o/6ccJehXE0OiSP4tx1uVCCtL7tZnfTJMinOvDuFInJjzFI/bDa9xMFBmr1CiAXGAFtCg+FVapNyb0ClVL6mGTLhL0j8EocZu+BEFX82I8rYJUzzeYMQpSe/3lQ4fjzAFlYMnUFUFiW+N0iG+hj2W/JVIzYod24ex3TYcxic4Egk0ivdUHIf3/OaC4faI9Aas+aP99dk5RMLdVP4b0VCVh2BNHX2Tzjzu5ghqnBTZ1i9cLOYMciByHExjquleH+Hz3qUf9Pb8+d7lmEI0NPDS6AJNQK54+rJ7PtDnVIGXdJpfXJ1La2NPBthGPG0IoCI1zc5OobYCFfTCj4OgE04/ImVuoWOh0bwSivMLSNkgS5vsXsj7ofviMHZDrJCrVc1Vfz4sVonVYGeDobhWQw0DA7s6K/ngn1ShqZzM1WaFqXU7IMIHMciFavyO9N/p2rP61gSILPvfiVUgHGRdoDIjorUhZm9G4IGw2H/wCRhc7skdtaZ65Ui/EF2dtYZazlhVHGQDDdl2KxhdGVpcLcSF+vPGMjqgIQRrNAVGmYC+w7j6Zo4H5EeIRugIwowthAzehGoWTXLttyATDly6BfgYvQyYcMoEVXJWEJfDWELEyOgAlUCr/+GzW4VOj2WybClqTTs48E3Vde6byg4YyNn6mniipBuz2mUxyn+7V998HiJGZ66ubaZR3XnxdrPrPWcvxDEsRc5dHssh/QzZVHa6qaEQopoWPhEeSDTcegrejzaAtizWrfT9WfSkUD9W5oogEP/HhdneGM7qSda/vJJpNol7xvP8MNf/8Z6L1jv29KEPMtD2H4VOmtnIOpAHXneNjQz/fjoU0bTyMWSIknz4tfGvixWIc2NEQ7KbyKrf+i+iodQiMgXJDB9VXicrlGe8Jv4c6TehIbRMrj/b+xhnYv2VuOypGa9T7uL5zmWb5cQ1evzSNhR+xd9wBRS0KYb3SFRa36YCXThOjWyOprgih25Uz4XIaThcdxVvwjcMAHz9oGH1Trj+en+rKFn7AfvATb/QwbTMxcZ2PHd0UXSpkNn2c6ALWEI11eMjCebTALZoFdSusa5KlMyJHb4wVKqp3X+v2x25aD9Pr+yt+GF7545hZ16/2EUSf1nmg5t7wWtY73UP4Q4m5dlaUNOkeUFHH25P0OrA9rWZLawBjKdHFYAr9lBtaE41t5aky2Tn9Vvqce+ZbOvP4V2liGKmD/0FDvQjGmgtmgquqQuwAKz2I/OB/mO7NuLV8/N4sLTvbon9bzGDvpUmlquaiDxnE48hJmnuQN1P5edeRMZXBYPBOIkXlNK5VG7NadLuPfsc1jD+mU6HtF+zXLxdPUnQ+mLX8kydQvd2yFipow7jwjev0rTNqLhBn6eATBDU+fKcCEUzqaeTqmE7ukkXxfS71O/nfIwY//NyP/EwqwFBLltL1zdgkPw3Y1wE7AZF8B6lerxyUaMQq0x/9EnjYqcvKdoXzVnKvSfY0/aBHwuUiyqbRY1SxSTDvxn6AyHmn26rll179pzP9dtgosucg+/NbbVi1xUmF0NWH3e1pXrm9Czn8PNCsCRysDdHdmm83o4mUbyoajO4YImRvxYgjPd5q6zRpyNNV8evr4bC1aQN2pT136zJciWJvFGo2WhpGbCzCoa9twiZoEzHqYYMKSF2jBcbkcrNXN0jeeEGTMsbSMjGqUsM2CgkpJTZf+B6Z096dR1EuqKO1XQYJZ5OSS2SXUSuNXYLTQMhAwAWqdXgPLlW+ef/2QEiNRrkei4eJEEkofdg1CvpugRn8f9bL9acY9ckfWB4WzcYEtDAJnNR4EM9wxf9t/SbjijC20Xtf8jmxfUwrNe3inFEIcJHxvk43k1n3Vgehgsktt6aQ7pVfU1qhlVOegOVHwP3scAJbIlg8zO1PWHIaubi66TJlTyW/2iqK73g5QqOPFEQMOnMVkNGH57OJF7UsKmIfxp5m5gbAgs6HhOPYEL+TlGKTJ8XruKrYkOr639CMkMWPtnDH0TYkYGn+MTHyVOmYmFm6C5t0CWBeJfg0fmqOduOc1ftuDyRWmwH/oj/GXXeKeVvGLs8JREoEkVw/uVQyJZJwrNwDe8p3XwbrUKETmETARSIIPNY6/QFKKDoeJjZkPNQKZGccp7JxFobwOBunfaEyQSknKCWvLoXrHzXHa+j7wakEdvyp1tsSjm2NS8YUhEdagqFW9CvAFWiuejMqbr5kjabMVyeaBnDRTBHUQ6ubojKbDEQrxLS7w52NYF+3LbR3bk8RsNua7U2tfEUkqaXifHsoYM6jIvdA+RQ+370TUeL1VevWdG0FsrRVkSyFMZSd6UBayM7YxaHpH80e29w7JHWoQ1hB2iLsLmLTXZOlek5VBsWSjGeDTLq9z3sbACnPkcPP0wJxJH4b8Uk0Rn1Zl3JZDzdhrnUVb/Dc2pHzrtCihgo3c/QFafE2s2gdQny8VdCz2ZU/8hTMcKLihmaOpj7mypVk0KIovCwErNrY4LKgV8PulL/SDzLsgpl8QE64UW2RKiAmioyb+STzbgi9KcOF2ww4cGwp/z4vY0WgrxxM3z19x4qJVgqdX/nTZ8ODAKf2AbVRARs/+OLIFPS0V02T9COPo5IQ340AugnhUHpHu1prfFVXANuLl2ayiKyTBHFgpzGriV132ZKyeR44FDCA3BVfgHh9T4HwdOa23SIRaGU5aOa8BHnozG4yyN8WvgkdAW9CqLse+IR5U0ecMkXGzVsBSRZ/6FYMU+fmS0PNzb9gzQTuufUcTlc3IvgEn2Zm4zRoeMZ79I978IEP1TYe0oiom1ez64Zc+qnbRX5EG5P8uPwwDJLMqifikh3kV91PB/4pIkcIxvHZ2Z9XT+cvhYq6m175lD8fJNtQdB+OIfGWXtAfJESgG91QysPO9RqIXdsFwB2RFn6AKCUGPPKN7ibCLrv+hWazEO0XQIbPJ2CB4XJfm8dDoWZ+vLUM/9UXnafDUJ2W4F0zTyacoYv6G6jQit2f3XCAIiRSTgyGYsUR/8m/IjbeAiP80tr/c/i6cZLokRHBpCThjcnPxye202rX9+91ZGwCc9yZnmgGmOvNLpVw19MLDLsmZyb/Am6mJa7QuAh5NIf5e8SgfbxaM3M6O9EscZxXS5RG9rPg1hsZftSqjsD+6MXUDjcS64JyeF+KkwKNBFf3HpRuTNy53ljqhiI0aGfGd0M2S1Eb2aqGQsP0b0RMoXHOEs+DOUxsLY6hOSXgXN7IDrSkZvqh3q1cA3TQ/Yn2gHdZGiM6c9EFcDLGiyeswv10iCIuXNAG5VF2O+4fis8Sz7qMvX8r6lGeRw7xt77lbtcGtiPypiF+IxqcdNqKzk/oj3O41ffMv6eZEgTg5rAzpG3X9lZKMSNSnhAz8YIBlWEDwtj3MbKLn0fTbKk4263Xxsv2znt0KV5E9pV5Fdh2vKB+iyzYaL/8jvGyURhLo6XU2+V18qpiv83Ttj43sWECVkEIz75XX7WNPfYdyfBt3DBrKmoUMxUwvYf1sjVA2BoiPv+j9AdO5HuACX2qmFYwxlZQHcZ9MNao/Yc1pyB6OSEF+y4anj6xD8TMZFrc+Yo7DTX0WVnAadqHm8QGnxKEpynwTK3CUbLalh0aGVqCiLNQGTcFqlBDzK6KK4a8CHa0313rN/fp6WNtrUo7jLDbqxYsER+DMZ1ikYtRs+5EItCr+5MuJr0ovZHyD3i/zZ2m9HlvrhsNh2qAkma8nuxtZfq2LoucRNtKJ2/gd/CN6EuP3UNvlkIvKbsDvjhiW+WPrI9NEFwAS0dWP6CXS4dJt/GMKrcgWwHMzjjkHWAHaGmME+okcIY3wN9nwgeJdnPlqhnEJiqBjdcUBP5jhgxXt/N0mzkcnEmh6GXklPPG2cZIujWNA2OMFl7+HC+2VSCQRsp3rebfzUeNLjkaOI273rgu5e/4EAE/+rtCi2UlKcwFWx4sW7V/OQddRB2PgpkR64sqDki7++MzFo1rtzepnnXk6cUB9GRqHrMXZyu4o36RYlGtAMM2N17weznFxb4db2ARqFGxVkiF07raFkUpP16zmTyLyfSjRYN+T4fuV+yN1eRgFHXEsRJhU76i5z/NLI/3mLotLUe5WCPerR4ZdD27N/9uDzx8yBenfa1RJU9M5iMUsLwQ4ltiXRnIHM+7AwPdqw7TyyF2vZMatSRf+L4HKMJevQWdGcAmPjtHJYyUFwb2kPnm41/g0vJx9qky+LQR6obKZA/NDctz+b54W74OSMkXywT1RMtIdcsRVc4hzLlvckoYnQWxqNoFTJdvJ//CpD0Vvz32AZlq5aKY3u3OPnBsYBTAzTTGvVeFIWzO3jn6aGUn84mI8mm/E2odU3b+Xx/Bew70JERyFw+g64T3jEucoGJJrgxtMS5W3HAgAA" alt="img2"style={imgstyle}/></div>
        <div onClick={()=>movetoproducts('Baby Transport')}><h4 >Baby Transport</h4><img src="https://th.bing.com/th/id/OIP.ZJCVoQUipGEHT8rrxwSIfwHaE7?w=292&h=195&c=7&r=0&o=5&pid=1.7" alt="img3"style={imgstyle}/></div>
       <div onClick={()=>movetoproducts('Health & Grooming')}><h4 >Health & Grooming</h4><img src="https://babysep.com/wp-content/uploads/2021/03/41OgFVjAcBL-300x360.jpg" alt="img4"style={imgstyle}/></div>
       <div onClick={()=>movetoproducts('Feeding & Nursing')}><h4 >Feeding & Nursing</h4><img src="https://th.bing.com/th/id/OIP.ZZSZZ-jSwhRO4EkZBcgnRwHaEK?w=294&h=180&c=7&r=0&o=5&pid=1.7" alt="img5"style={imgstyle}/></div>
       <div onClick={()=>movetoproducts('Bath & Skincare')}><h4>Bath & Skincare</h4><img src="https://th.bing.com/th/id/OIP.L32VpBV-EefXQ9cX5m2CnAHaEJ?w=276&h=180&c=7&r=0&o=7&pid=1.7&rm=3" alt="img7"style={imgstyle}/></div>
       <div onClick={()=>movetoproducts('Baby Clothing')}><h4>Baby Clothing</h4><img src="https://th.bing.com/th/id/OIP.vTMBHkJtY6Ga5Sday0m90gHaHa?w=189&h=189&c=7&r=0&o=7&pid=1.7&rm=3" alt="img8"style={imgstyle}/></div>
      </div>
      <div style={{ display: 'flex',justifyContent: 'center',  alignItems: 'center',gap: '5px'}}>
  <Link to="/products">
    <div style={{ width: '680px', height: '500px' }}>
      <img src="img5.avif" alt="img10" style={{ width: '100%',height: '100%',objectFit: 'cover' }}/>
    </div>
  </Link>

  <Link to="/products">
    <div style={{ width: '660px', height: '500px' }}>
      <img src="img6.avif" alt="img11" style={{ width: '100%',height: '100%',objectFit: 'cover' }}/>
    </div>
  </Link>
</div>


    </div>
    <Footer/>
    
    </div >
  );
}

export default Home;
const imgstyle={
  width:"150px",
  height:"150px",
 borderRadius:'100px'
}