#	Expression	                    Predicted result	                                Predicted type
1	"5" + 1	                               51	                                           string
2	"5" - 1	                                4	                                            number
3	"10" * 2	                           20	                                            number
4	"10" / 2                            	5                                           	number
5	5 + true	                            6	                                            number          
6	5 + false	                            5	                                            number   
7	null + 5	                            nan	                                            object      //didnt got this one right
8	undefined + 5	                      undefined	                                        undefined   //didnt got this one right       
9	null == undefined	                    true	                                        boolean   
10	null === undefined	                    false	                                         boolean
11	0 == false	                            true	                                         boolean
12	0 === false	                            false                                            boolean
13	"" == 0	                                true                                             boolean
14	"" === 0	                            false                                            boolean
15	Boolean("0")	                        true                                  	         boolean
16	Boolean([])	                            true	                                          boolean
17	Number("")                            	  0                                               number
18	Number("Hello")	                         nan	                                          number    //didnt predicted type correctly
19	typeof null	                            object	                                          string
20	typeof NaN	                            number                                            string