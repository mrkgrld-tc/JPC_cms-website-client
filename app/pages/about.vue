<template>
<!-- Each section renders only when it is filled in on Strapi -->
<AboutHistory
 v-if="aboutpageData?.data?.history_section"
:history_section="aboutpageData.data.history_section"/>
<AboutInspiration
v-if="aboutpageData?.data?.inspiration_section"
:inspiration_section="aboutpageData.data.inspiration_section"/>
<AboutPresidentMessage
v-if="aboutpageData?.data?.message_section"
:message_section="aboutpageData.data.message_section"/>
<AboutMissionVision
v-if="aboutpageData?.data?.statement_section"
:statement_section="aboutpageData.data.statement_section"/>

<AboutCommunityProgram />
</template>

<script lang="ts" setup>
import type { History } from '~/types/history';
import type { Inspiration } from '~/types/inspiration';
import type { Statement } from '~/types/statement';
import type { Message } from '~/types/message';

interface AboutpageData {
    id: number,
    history_section: History
    inspiration_section: Inspiration
    message_section: Message
    statement_section: Statement
}

const { findSingle } = useStrapiApi()

const { data: aboutpageData } = await findSingle<{ data: AboutpageData }>(
    'about-page',
    {
        populate: {
            history_section: { 
                populate: {
                    primary_cta: {populate: '*'},
                    image: { populate: '*'}
                }  
            }, 
            inspiration_section:{ populate: '*'},
            message_section: {  
                populate: {
                    primary_cta: {populate: '*'},
                    image: { populate: '*'}
                }  
            },
            statement_section: { populate: '*' },
        },
    }
)
 
</script>
