import React from 'react';
import _ from 'lodash';
import { GetServerSidePropsContext, InferGetServerSidePropsType } from 'next';
import { NextSeo } from 'next-seo';
import Image from 'next/image';
import Layout from '../../../components/layout/layout';
import { styled, theme } from '../../../styles/stitches.config';
import { Column } from '../../../components/basic/basic';
import { getShop } from '../../../utils/api/get-shop';
import { ButtonNew } from '../../../components/button-new/button-new';
import { Heading2, labelTextStyles, Paragraph } from '../../../components/text/text';
import { Divider } from '../../../components/divider/divider';
import venmoSrc from '../../../public/images/venmo.png';
import cashAppSrc from '../../../public/images/cash-app.png';
// import paypalSrc from '../../../public/images/paypal.png';

export const getShopPaymentLinksServerSideProps = async ({ query }: GetServerSidePropsContext) => {
  const shopPathName = query.shopPathName as string | undefined;
  const shop = await getShop(shopPathName ?? 'NO_SHOP_PATH_NAME_SUPPLIED');
  return {
    props: {
      shop,
    },
  };
};

const TextDescriptionColumn = styled(Column, { gap: '16px', alignItems: 'center' });
const ButtonCard = styled(Column, {
  gap: '24px',
  alignItems: 'center',
  width: '448px',
  padding: '40px 24px 40px 24px',
  borderRadius: 4,
  backgroundColor: 'White',
});

const ShopPaymentLinksColumn = styled(Column, {
  gap: '40px',
  alignItems: 'center',
  maxWidth: '400px',
  padding: '80px 0px 40px 0px',
});

const CenteredParagraph = styled(Paragraph, {
  textAlign: 'center',
});

export const ShopPaymentLinksPage = ({
  shop,
}: InferGetServerSidePropsType<typeof getShopPaymentLinksServerSideProps>) => {
  const venmoUsername = shop?.venmoUsername;
  const cashAppUsername = shop?.cashAppUsername;

  return (
    <Layout>
      <NextSeo title={`${shop?.name} payment links`} noindex={true} />
      <ShopPaymentLinksColumn>
        <TextDescriptionColumn>
          <Heading2>Pay Salty Sniffs</Heading2>
          <CenteredParagraph>Hey! Thanks for shopping with me. You can use these links to pay me.</CenteredParagraph>
          {shop && (
            <ButtonNew type='textTransparent' css={{ width: '100%' }} linkTo={`/shop/${shop.pathName}`}>
              Visit {shop.name}
            </ButtonNew>
          )}
        </TextDescriptionColumn>

        <ButtonCard>
          {cashAppUsername && (
            <ButtonNew type='default' css={{ width: '100%' }} linkTo={`/shop/${shop.pathName}`}>
              Pay on Rejoicy
            </ButtonNew>
          )}

          <Divider
            label='or'
            css={{ gap: '16px' }}
            labelCss={{ ...labelTextStyles, color: theme.colors.medium, fontSize: '12px', lineHeight: '16px' }}
          />

          {venmoUsername && (
            <ButtonNew
              type='default'
              css={{ backgroundColor: '#3C95D2', width: '100%' }}
              linkTo={`https://venmo.com/u/${venmoUsername}`}
            >
              <Image src={venmoSrc} width='86px' height='29px' alt='Venmo Logo' />
            </ButtonNew>
          )}

          {cashAppUsername && (
            <ButtonNew
              type='default'
              css={{ backgroundColor: '#00D632', width: '100%' }}
              linkTo={`https://cash.app/$${cashAppUsername}`}
            >
              <Image src={cashAppSrc} width='33px' height='33px' alt='Cash App Logo' />
            </ButtonNew>
          )}
        </ButtonCard>
      </ShopPaymentLinksColumn>
    </Layout>
  );
};