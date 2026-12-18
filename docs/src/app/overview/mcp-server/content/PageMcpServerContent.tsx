'use client';

import { PageMcpServerTocConstants } from '@/app/overview/mcp-server/constants/PageMcpServerToc.constant';
import { Article } from '@/shared/app/components/Article';
import { Content } from '@/shared/app/components/Content';
import { PageArticle } from '@/shared/app/components/PageArticle';
import { Code } from '@/shared/app/components/Code';
import dedent from 'dedent';
import { Section } from 'mosuk-ui/components/Section';
import { Typography } from 'mosuk-ui/components/Typography';

export default function PageMcpServerContent() {
  // 0. Данные
  const mcpJson = dedent`
    {
      "mcpServers": {
        "mosuk-ui": {
          "url": "https://mcp.mosuk.ru/mosuk-ui"
        }
      }
    }
  `;

  // 1. Рендер
  return (
    <Content toc={PageMcpServerTocConstants}>
      <PageArticle title='MCP Server'>
        <Typography variant='tertiary' type='p3'>
          Streamable HTTP MCP для mosuk-ui на mcp.mosuk.ru/mosuk-ui.
        </Typography>
      </PageArticle>

      <Section>
        <Article>
          <Typography type='h4' id='setup' className='scroll-mt-14'>
            Подключение
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Добавьте сервер `mosuk-ui` в конфиг MCP клиента. Имя сервера и
            пакет - только mosuk-ui.
          </Typography>
        </Article>
        <Code language='json' code={mcpJson} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='tools' className='scroll-mt-14'>
            Tools
          </Typography>
          <Typography variant='tertiary' type='p2'>
            `list_components`, `get_component`, `get_component_docs`,
            `get_component_source_code`, `get_component_source_styles`,
            `get_theme_variables`, `get_docs`, `get_kit_rules`. Source и styles
            читаются из установленного пакета `mosuk-ui`.
          </Typography>
        </Article>
      </Section>
    </Content>
  );
}
