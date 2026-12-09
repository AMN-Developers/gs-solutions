import Link from "next/link";
import {
  Box,
  IconButton,
  Text,
  Link as ChakraLink,
  Button,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { CloseIcon } from "@chakra-ui/icons";
import { CustomImage } from "@/components/CustomImage";
import { useRouter } from "next/router";
import { useState } from "react";
import type { Product } from "@/hooks/useProducts";

const MotionBox = motion(Box);

interface ProductProps {
  type: string;
  param: string | null;
  productRef: React.RefObject<HTMLDivElement>;
  itemList: Product[];
}

export default function Product({
  type,
  productRef,
  itemList,
  param,
}: ProductProps) {
  const router = useRouter();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const removeParam = (param: string) => {
    const { pathname, query } = router;
    const params = new URLSearchParams(query as unknown as string);
    params.delete(param);
    router.replace({ pathname, query: params.toString() }, undefined, {
      shallow: true,
    });
  };

  return (
    <Box ref={productRef} pb={4} id={`${type}-${Number(param)}`}>
      {param
        ? itemList
            .filter((item) => item.id === Number(param))
            .map((selectedProduct) => (
              <MotionBox
                backgroundColor={"#fff"}
                bgImage={`linear-gradient(0deg, rgba(${selectedProduct.hover_color}) 5%, rgba(255,255,255,1) 5%, rgba(255,255,255,1) 51%, rgba(255,255,255,1) 95%, rgba(${selectedProduct.hover_color}) 90%)`}
                rounded={"md"}
                p={8}
                py={{ base: 24, md: 12 }}
                key={selectedProduct.id}
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -100 }}
                transition={{ duration: 1.5, ease: "easeIn" }}
              >
                <Box
                  display={"flex"}
                  justifyContent={"space-between"}
                  alignItems={"center"}
                >
                  <Text fontSize={"2xl"} fontWeight={"bold"} as={"h2"}>
                    {selectedProduct.title}
                  </Text>
                  <IconButton
                    aria-label="Fechar detalhes do produto"
                    icon={<CloseIcon />}
                    onClick={() => {
                      removeParam(type);
                    }}
                  />
                </Box>
                <Box
                  w={"full"}
                  mt={4}
                  display={"flex"}
                  flexDirection={{ base: "column", md: "row" }}
                  gap={4}
                >
                  <CustomImage
                    src={
                      selectedSize && Array.isArray(selectedProduct.sizes)
                        ? selectedProduct.sizes.find(
                            (s) => s.size === selectedSize,
                          )?.image || selectedProduct.large_image
                        : selectedProduct.large_image
                    }
                    alt={selectedProduct.alt}
                    width={183}
                    height={268}
                    mx={{ base: "auto", md: 0 }}
                  />
                  <Box
                    display={"flex"}
                    flexDirection={"column"}
                    justifyContent={"space-between"}
                    gap={4}
                  >
                    <Text
                      dangerouslySetInnerHTML={{
                        __html: selectedProduct.description,
                      }}
                    />

                    {selectedProduct.recomended && (
                      <Box>
                        <Text fontWeight={"bold"}>
                          Diluição recomendada: 1:{selectedProduct.recomended}
                        </Text>
                        <ChakraLink
                          color={`rgba(${selectedProduct.hover_color})`}
                          as={Link}
                          href={`/calculadora?proportion=${selectedProduct.recomended}`}
                        >
                          calculadora de diluição
                        </ChakraLink>
                      </Box>
                    )}

                    {Array.isArray(selectedProduct.sizes) &&
                      selectedProduct.sizes.length > 0 && (
                        <Box
                          display={"flex"}
                          gap={2}
                          flexWrap={"wrap"}
                          justifyContent={{ base: "center", md: "left" }}
                        >
                          {selectedProduct.sizes.map((size) => (
                            <Button
                              key={size.size}
                              onClick={() => setSelectedSize(size.size)}
                              bgColor={
                                selectedSize === size.size
                                  ? `rgba(${selectedProduct.hover_color})`
                                  : "transparent"
                              }
                              border={
                                selectedSize === size.size
                                  ? "none"
                                  : `2px solid rgba(${selectedProduct.hover_color})`
                              }
                              color={
                                selectedSize === size.size
                                  ? "white"
                                  : `rgba(${selectedProduct.hover_color})`
                              }
                              _hover={{
                                bgColor: `rgba(${selectedProduct.hover_color})`,
                                color: "white",
                              }}
                              fontSize={{ base: "sm", md: "md" }}
                            >
                              {size.size}
                            </Button>
                          ))}
                        </Box>
                      )}

                    <Box
                      display={"flex"}
                      flexDirection={{ base: "column", md: "row" }}
                      gap={2}
                      flexWrap={"wrap"}
                    >
                      {selectedProduct.title === "Max Fresh" ? (
                        <>
                          <Button
                            onClick={() =>
                              window.open(selectedProduct.zen, "_blank")
                            }
                            bgColor={`rgba(${selectedProduct.hover_color})`}
                            color={"white"}
                            _hover={{
                              bgColor: `rgba(${selectedProduct.hover_color})`,
                            }}
                            fontSize={{ base: "xx-small", md: "md" }}
                          >
                            FDS ZEN
                          </Button>
                          <Button
                            onClick={() =>
                              window.open(selectedProduct.aura, "_blank")
                            }
                            bgColor={`rgba(${selectedProduct.hover_color})`}
                            color={"white"}
                            _hover={{
                              bgColor: `rgba(${selectedProduct.hover_color})`,
                            }}
                            fontSize={{ base: "xx-small", md: "md" }}
                          >
                            FDS AURA
                          </Button>
                        </>
                      ) : (
                        <Button
                          onClick={() =>
                            window.open(selectedProduct.fds, "_blank")
                          }
                          bgColor={`rgba(${selectedProduct.hover_color})`}
                          color={"white"}
                          _hover={{
                            bgColor: `rgba(${selectedProduct.hover_color})`,
                          }}
                          fontSize={{ base: "xx-small", md: "md" }}
                        >
                          FDS
                        </Button>
                      )}
                      <Button
                        onClick={() =>
                          window.open(selectedProduct.boletim, "_blank")
                        }
                        bgColor={`rgba(${selectedProduct.hover_color})`}
                        color={"white"}
                        _hover={{
                          bgColor: `rgba(${selectedProduct.hover_color})`,
                        }}
                        fontSize={{ base: "xx-small", md: "md" }}
                      >
                        BOLETIM TÉCNICO
                      </Button>
                      {selectedProduct.boletim_spray && (
                        <Button
                          onClick={() =>
                            window.open(selectedProduct.boletim_spray, "_blank")
                          }
                          bgColor={`rgba(${selectedProduct.hover_color})`}
                          color={"white"}
                          _hover={{
                            bgColor: `rgba(${selectedProduct.hover_color})`,
                          }}
                          fontSize={{ base: "xx-small", md: "md" }}
                        >
                          BOLETIM TÉCNICO SPRAY
                        </Button>
                      )}
                      <Button
                        bgColor={`rgba(${selectedProduct.hover_color})`}
                        color={"white"}
                        _hover={{
                          bgColor: `rgba(${selectedProduct.hover_color})`,
                        }}
                        fontSize={{ base: "xx-small", md: "md" }}
                        textTransform={"uppercase"}
                        onClick={() =>
                          window.open(
                            "https://api.whatsapp.com/send?phone=5511913591344&text=Ol%C3%A1,%20vim%20pelo%20Site%20Institucional.%20",
                          )
                        }
                      >
                        Compre Agora!
                      </Button>
                    </Box>
                  </Box>
                </Box>
              </MotionBox>
            ))
        : null}
    </Box>
  );
}
