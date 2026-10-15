<template>
<AboutHistory 
 v-if="aboutpageData"
:history_section="aboutpageData.data.history_section"/>
<AboutInspiration
v-if="aboutpageData"
:inspiration_section="aboutpageData.data.inspiration_section"/>
<AboutPresidentMessage
v-if="aboutpageData"
:message_section="aboutpageData.data.message_section"/>

<AboutMissionVision
v-if="aboutpageData"
:statement_section="aboutpageData.data.statement_section"/>

<!-- <AboutCommunityProgram
v-if="aboutpageData"
:community_section="aboutpageData.data.community_section"/>   -->
</template>

<script lang="ts" setup>
import type { History } from '~/types/history';
import type { Inspiration } from '~/types/inspiration';
import type { Statement } from '~/types/statement';
import type { Message } from '~/types/message';
import type { Community } from '~/types/community';

interface AboutpageData {
    id: number,
    history_section: History
    inspiration_section: Inspiration
    message_section: Message
    statement_section: Statement
    community_section: Community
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
            // community_section: { 
            //     populate: {
            //             list: {populate: '*'}

            //     }
            // }
        },
    }
)
 
</script>
